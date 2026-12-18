declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

const form = document.querySelector<HTMLFormElement>('[data-builder]');

if (form) {
  const { message: pattern = '', success = '', subject = '', endpoint, email, messenger, template = '' } = form.dataset;
  const isDemo = form.dataset.demo === 'true';
  const preview = form.querySelector<HTMLElement>('[data-preview]');
  const status = form.querySelector<HTMLElement>('[data-status]');
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const messengerLink = form.querySelector<HTMLAnchorElement>('[data-messenger-link]');
  const demoNote = document.querySelector<HTMLDialogElement>('#demoNote');

  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | null;

  const compose = () => {
    const data = new FormData(form);
    return pattern.replace(/\{(\w+)\}/g, (_, key: string) => String(data.get(key) ?? ''));
  };

  const refresh = () => {
    const message = compose();
    if (preview) preview.textContent = message;
    if (messengerLink && messenger) {
      messengerLink.href = `https://m.me/${messenger}?text=${encodeURIComponent(message)}`;
    }
  };

  const say = (text: string, isError = false) => {
    if (!status) return;
    status.textContent = text;
    status.classList.toggle('is-error', isError);
  };

  const setError = (input: HTMLInputElement, invalid: boolean) => {
    const error = document.getElementById(`${input.id}-error`);
    input.setAttribute('aria-invalid', String(invalid));
    if (invalid) input.setAttribute('aria-describedby', `${input.id}-error`);
    else input.removeAttribute('aria-describedby');
    if (error) error.hidden = !invalid;
  };

  const validate = () => {
    const name = field('name');
    const contact = field('contact');
    if (!name || !contact) return false;
    const contactValue = contact.value.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue);
    const looksLikePhone = contactValue.replace(/\D/g, '').length >= 7;
    const nameBad = name.value.trim().length < 2;
    const contactBad = !looksLikeEmail && !looksLikePhone;
    setError(name, nameBad);
    setError(contact, contactBad);
    if (nameBad) name.focus();
    else if (contactBad) contact.focus();
    return !nameBad && !contactBad;
  };

  const showDemoNote = (message: string) => {
    if (!demoNote) return;
    const slot = demoNote.querySelector<HTMLElement>('[data-demo-message]');
    if (slot) slot.textContent = message;
    demoNote.showModal();
  };

  const track = () => {
    window.plausible?.('Lead', { props: { template } });
    window.gtag?.('event', 'generate_lead', { template });
  };

  form.addEventListener('change', refresh);
  form.addEventListener('input', (event) => {
    const input = event.target as HTMLInputElement;
    if (input.getAttribute('aria-invalid') === 'true') setError(input, false);
  });
  refresh();

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    say('');
    if (field('website')?.value) {
      say(success);
      return;
    }
    if (!validate()) return;

    const name = field('name')?.value.trim() ?? '';
    const contact = field('contact')?.value.trim() ?? '';
    const message = compose();
    const body = `${message}\n\nName: ${name}\nContact: ${contact}`;

    if (isDemo) {
      showDemoNote(body);
      return;
    }

    if (!endpoint) {
      if (!email) {
        say('We could not send this from the website. Please call or message us instead.', true);
        return;
      }
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      say('Your email app should now be open with the message ready to send.');
      track();
      return;
    }

    const label = submit?.textContent ?? '';
    if (submit) {
      submit.disabled = true;
      submit.textContent = 'Sending';
    }
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, contact, message, subject, page: window.location.href }),
      });
      if (!response.ok) throw new Error(`Lead endpoint answered ${response.status}`);
      say(success);
      form.reset();
      refresh();
      track();
    } catch {
      say('We could not send your message just now. Please try again, or call or message us instead.', true);
    } finally {
      if (submit) {
        submit.disabled = false;
        submit.textContent = label;
      }
    }
  });

  if (isDemo) {
    for (const link of form.querySelectorAll<HTMLAnchorElement>('[data-messenger-link], [data-demo-link]')) {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        showDemoNote(compose());
      });
    }
  }

  demoNote?.addEventListener('click', (event) => {
    if (event.target === demoNote) demoNote.close();
  });
}

export {};
