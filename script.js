(() => {
  document.querySelectorAll('.qty').forEach(qty => {
    const input = qty.querySelector('input');
    const [minus, plus] = qty.querySelectorAll('button');
    minus?.addEventListener('click', () => input.value = Math.max(1, Number(input.value || 1) - 1));
    plus?.addEventListener('click', () => input.value = Number(input.value || 1) + 1);
  });

  document.querySelectorAll('.thumb-row .thumb').forEach((thumb, index, thumbs) => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(item => item.classList.remove('active'));
      thumb.classList.add('active');
      const gallery = document.querySelector('.gallery-main');
      const fills = ['#d9ece9','#ead7c2','#d5e8cf','#cfdced'];
      if (gallery) gallery.style.background = fills[index] || fills[0];
    });
  });

  document.querySelectorAll('.accordion button').forEach(button => {
    button.addEventListener('click', () => button.closest('.accordion')?.classList.toggle('open'));
  });
})();
