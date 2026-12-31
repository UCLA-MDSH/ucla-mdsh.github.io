(() => {
  const faq = document.querySelector('.faq');
  const input = faq.querySelector('#faq-query');
  const clear = faq.querySelector('#faq-clear');
  const topics = faq.querySelector('.faq-topics');
  const tools = faq.querySelector('.faq-tools');
  const status = tools.querySelector('[role="status"]');
  const sections = [...faq.querySelectorAll('.faq-topic')];
  const questions = [...faq.querySelectorAll('details')];

  // Search the text of closed answers too. Ignore punctuation in terms such as F-1.
  const normalize = text => text.toLowerCase().replace(/[-‐‑]/g, '').replace(/\s+/g, ' ').trim();
  const index = questions.map(details => normalize(
    details.parentElement.querySelector('h2').textContent + ' ' +
    details.querySelector('summary').textContent + ' ' +
    details.querySelector('.faq-copy').textContent
  ));

  function filter() {
    const query = normalize(input.value);
    const terms = query.split(' ');
    let count = 0;
    questions.forEach((details, i) => {
      details.hidden = !terms.every(term => index[i].includes(term));
      if (!details.hidden) count++;
    });
    sections.forEach(section => {
      section.hidden = !section.querySelector('details:not([hidden])');
      section.querySelector('.faq-back').hidden = !!query;
    });
    clear.hidden = !input.value;
    topics.hidden = !!query;
    tools.querySelector('.faq-controls').hidden = !count;
    status.textContent = count
      ? count + (count === 1 ? ' question' : ' questions') + (query ? ' found' : '')
      : 'No matches. Try a different keyword or clear your search.';
  }

  function resetSearch() {
    input.value = '';
    filter();
  }

  function setExpanded(open) {
    questions.forEach(details => {
      if (!details.hidden) details.open = open;
    });
  }

  // A shared link or an in-answer reference may point outside the current results.
  function revealTarget() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !faq.contains(target)) return;
    if (target.closest('[hidden]')) resetSearch();
    if (target.matches('details')) {
      target.open = true;
      target.querySelector('summary').focus({ preventScroll: true });
    }
    target.scrollIntoView();
  }

  input.addEventListener('input', filter);
  clear.addEventListener('click', () => {
    resetSearch();
    input.focus();
  });
  faq.querySelector('#faq-expand').addEventListener('click', () => setExpanded(true));
  faq.querySelector('#faq-collapse').addEventListener('click', () => setExpanded(false));
  window.addEventListener('hashchange', revealTarget);
  // Following the current link again does not trigger a hash change.
  faq.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) revealTarget();
  });

  // Print all visible results, then restore the reader's selections.
  let closed = [];
  window.addEventListener('beforeprint', () => {
    closed = questions.filter(details => !details.open);
    setExpanded(true);
  });
  window.addEventListener('afterprint', () => {
    closed.forEach(details => { details.open = false; });
  });

  faq.querySelector('.faq-search').hidden = false;
  tools.hidden = false;
  filter();
  revealTarget();
})();
