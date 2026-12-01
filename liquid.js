document.addEventListener('pointermove', event => {
  const x = (event.clientX / window.innerWidth - .5) * 8;
  const y = (event.clientY / window.innerHeight - .5) * 8;
  document.documentElement.style.setProperty('--pointer-x', `${x}px`);
  document.documentElement.style.setProperty('--pointer-y', `${y}px`);
});
