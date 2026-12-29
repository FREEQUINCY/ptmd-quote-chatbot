(() => {
  const root = document.documentElement;
  const content = document.querySelector('[data-ptmd-section]') || document.querySelector('main') || document.body;
  const section = content.dataset.ptmdSection || 'ceramic-selector';
  let pending = false;
  let last = '';

  function longestSingleExpansion(width) {
    // Measure a visual clone so live disclosure state and focus do not jump.
    // The host needs room for the longest single expansion, not whichever
    // short answer happened to open first.
    const probe = content.cloneNode(true);
    probe.setAttribute('aria-hidden', 'true');
    for (const item of probe.querySelectorAll('details[name]')) item.removeAttribute('name');
    // Connected radios with the same name would uncheck the live selector.
    for (const input of probe.querySelectorAll('input[type="radio"][name]')) input.removeAttribute('name');
    Object.assign(probe.style, {
      position: 'fixed',
      left: '0',
      top: '0',
      width: `${width}px`,
      height: 'auto',
      minHeight: '0px',
      maxHeight: 'none',
      overflow: 'visible',
      visibility: 'hidden',
      pointerEvents: 'none',
      zIndex: '-1'
    });
    document.body.append(probe);
    const measure = () => Math.ceil(Math.max(probe.scrollHeight, probe.getBoundingClientRect().height));
    const openItems = [...probe.querySelectorAll('details')].filter(item =>
      !item.closest('[hidden]') && getComputedStyle(item).display !== 'none');
    const currentHeight = measure();
    for (const item of openItems) item.open = false;
    let longestHeight = measure();
    for (const item of openItems) {
      item.open = true;
      longestHeight = Math.max(longestHeight, measure());
      item.open = false;
    }
    probe.remove();
    return Math.max(currentHeight, longestHeight);
  }

  function report() {
    pending = false;
    const width = Math.ceil(root.clientWidth);
    const fillSlot = section === 'ceramic-faq';
    const minHeight = (fillSlot || content.id === 'pricing')
      ? longestSingleExpansion(width)
      : Math.ceil(Math.max(content.scrollHeight, content.getBoundingClientRect().height));
    if (fillSlot) content.style.minHeight = `${Math.max(root.clientHeight, minHeight)}px`;
    // Pricing lives in a Wix iframe with an independently sized outer slot.
    // Report the longest disclosure to the host, but never grow the iframe's
    // own document beyond that slot: that creates a competing scroll surface.
    const state = `${width}:${root.clientHeight}:${minHeight}`;
    if (state === last) return;
    last = state;
    parent.postMessage({
      ptmdSectionHeight: true,
      section,
      width,
      minHeight,
      height: minHeight
    }, '*');
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(report);
  }

  new ResizeObserver(schedule).observe(document.body);
  new ResizeObserver(schedule).observe(content);
  addEventListener('resize', schedule);
  addEventListener('load', schedule);
  addEventListener('pageshow', schedule);
  document.addEventListener('toggle', schedule, true);
  document.fonts?.ready.then(schedule);
  for (const image of document.images) image.addEventListener('load', schedule);
  schedule();
})();
