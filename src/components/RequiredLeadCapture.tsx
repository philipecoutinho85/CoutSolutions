import { useEffect } from 'react';
import LeadCapture from './LeadCapture';

function enforceRequiredMessage() {
  const form = document.querySelector<HTMLFormElement>('form[data-lead-form="true"]');
  if (!form) return;

  const textarea = form.querySelector<HTMLTextAreaElement>('textarea');
  if (!textarea) return;

  textarea.required = true;
  textarea.setAttribute('aria-required', 'true');

  const label = textarea.closest('label');
  const optionalLabel = label?.querySelector('span');
  if (optionalLabel?.textContent?.toLowerCase().includes('opcional')) {
    optionalLabel.remove();
  }
}

export default function RequiredLeadCapture() {
  useEffect(() => {
    enforceRequiredMessage();

    const observer = new MutationObserver(enforceRequiredMessage);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return <LeadCapture />;
}
