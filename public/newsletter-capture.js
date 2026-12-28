import('/newsletter-capture-markup.js').then(({ newsletterMarkup }) => {
  const FORM_ID = 'cout-newsletter-capture';
  const FINAL_CTA_TITLE = 'Precisa transformar análise em decisão?';

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function isInsightArticle() {
    return window.location.pathname.startsWith('/insights/') && window.location.pathname !== '/insights/';
  }

  function getArticleTitle() {
    return document.querySelector('article h1')?.textContent?.trim() || 'Insight Cout Solutions';
  }

  function buildForm() {
    const title = getArticleTitle();
    const wrapper = document.createElement('section');
    wrapper.id = FORM_ID;
    wrapper.setAttribute('aria-labelledby', `${FORM_ID}-title`);
    wrapper.style.cssText = [
      'margin-top:32px',
      'border:1px solid rgba(253,54,97,.28)',
      'background:linear-gradient(135deg,#020617 0%,#0f172a 58%,#111827 100%)',
      'border-radius:24px',
      'padding:28px',
      'color:#fff',
      'box-shadow:0 24px 70px rgba(15,23,42,.16)'
    ].join(';');

    wrapper.innerHTML = newsletterMarkup(title, window.location.pathname);

    const form = wrapper.querySelector('[data-newsletter-form]');
    const status = wrapper.querySelector('[data-newsletter-status]');
    const button = wrapper.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const payload = {
        name: formData.get('name') || '',
        email: formData.get('email') || '',
        articleTitle: formData.get('articleTitle') || getArticleTitle(),
        sourcePath: formData.get('sourcePath') || window.location.pathname,
        consent: formData.get('consent') === 'on'
      };

      if (!payload.name || !payload.email || !payload.consent) {
        status.textContent = 'Informe seu nome, e-mail e confirme o consentimento para continuar.';
        status.style.color = '#fecaca';
        return;
      }

      button.disabled = true;
      button.style.filter = 'grayscale(.25)';
      status.textContent = 'Enviando cadastro...';
      status.style.color = '#cbd5e1';

      try {
        const response = await fetch('/api/newsletter/subscribe', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await response.json().catch(() => ({}));

        if (!response.ok || !data.ok) {
          throw new Error(data.message || 'Não foi possível concluir o cadastro agora.');
        }

        form.reset();
        status.textContent = 'Cadastro realizado. Você entrou na lista de conteúdos da Cout Solutions.';
        status.style.color = '#bbf7d0';

        let analyticsConsent = false;
        try { analyticsConsent = window.localStorage.getItem('cout_cookie_consent_v2') === 'all'; } catch { /* Consent unavailable: do not track. */ }
        if (analyticsConsent && window.gtag) {
          window.gtag('event', 'newsletter_signup', {
            event_category: 'lead',
            event_label: window.location.pathname
          });
        }
      } catch (error) {
        status.textContent = error.message || 'Não foi possível concluir o cadastro agora.';
        status.style.color = '#fecaca';
      } finally {
        button.disabled = false;
        button.style.filter = 'none';
      }
    });

    return wrapper;
  }

  function findFinalDiagnosisCta(article) {
    const headings = Array.from(article.querySelectorAll('section h2'));
    const heading = headings.find((item) => item.textContent?.trim() === FINAL_CTA_TITLE);
    return heading?.closest('section') || null;
  }

  function insertCapture() {
    if (!isInsightArticle() || document.getElementById(FORM_ID)) return;

    const article = document.querySelector('article');
    if (!article) return;

    const form = buildForm();
    const finalDiagnosisCta = findFinalDiagnosisCta(article);

    if (finalDiagnosisCta) {
      finalDiagnosisCta.replaceWith(form);
      return;
    }

    article.appendChild(form);
  }

  function scheduleInsert() {
    window.setTimeout(insertCapture, 250);
    window.setTimeout(insertCapture, 900);
    window.setTimeout(insertCapture, 1800);
  }

  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  history.pushState = function pushStateProxy(...args) {
    const result = originalPushState.apply(this, args);
    scheduleInsert();
    return result;
  };

  history.replaceState = function replaceStateProxy(...args) {
    const result = originalReplaceState.apply(this, args);
    scheduleInsert();
    return result;
  };

  window.addEventListener('popstate', scheduleInsert);
  window.addEventListener('DOMContentLoaded', scheduleInsert);
  window.addEventListener('load', scheduleInsert);
  scheduleInsert();
});
