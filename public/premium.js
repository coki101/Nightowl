/* Load local, generated WebP art only when it exists; preserve the previous
 * hero and token art if a deployment has not received the image pack yet. */
(() => {
  for (const img of document.querySelectorAll('img[data-premium]')) {
    const file = img.dataset.premium;
    if (!/^premium-[a-z]+\.webp$/.test(file)) continue;
    const figure = img.closest('figure');
    const probe = new Image();
    probe.onload = () => {
      img.src = probe.src;
      img.classList.add('art-ready');
      if (figure?.hidden) figure.hidden = false;
    };
    probe.onerror = () => {
      // Existing images remain visible; optional illustrations stay hidden.
    };
    probe.src = 'assets/' + file;
  }
})();
