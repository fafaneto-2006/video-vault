const views = document.querySelectorAll('.view');
const nav = document.querySelectorAll('.nav-link');
const toast = document.querySelector('#toast');
const dynamic = document.querySelector('#dynamicDownloads');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

function openView(name) {
  views.forEach(view => view.classList.toggle('active', view.id === name));
  nav.forEach(button => button.classList.toggle('active', button.dataset.view === name));
}

nav.forEach(button => button.addEventListener('click', () => openView(button.dataset.view)));

function titleFromUrl(url) {
  try { return new URL(url).hostname.replace('www.', '').split('.')[0] + ' — vídeo autorizado'; }
  catch { return 'Nova transferência'; }
}

function requestLocalDownload(url, title) {
  const link = document.createElement('a');
  link.href = url;
  link.download = `${title.replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'video'}`;
  link.rel = 'noopener';
  document.body.append(link);
  link.click();
  link.remove();
}

document.querySelector('#downloadForm').addEventListener('submit', event => {
  event.preventDefault();
  const url = document.querySelector('#videoUrl').value;
  const quality = document.querySelector('input[name="quality"]:checked').value;
  const card = document.createElement('article');
  card.className = 'media-card';
  card.innerHTML = `<div class="thumb city"><span>↓</span></div><div class="media-details"><p class="media-meta">A PREPARAR · ${quality.toUpperCase()}</p><h3>${titleFromUrl(url)}</h3><p class="progress-text">0% · A preparar transferência</p></div>`;
  dynamic.prepend(card);
  document.querySelector('#videoUrl').value = '';
  openView('library');
  showToast('Transferência adicionada à fila.');
  let progress = 0;
  const progressText = card.querySelector('.progress-text');
  const timer = setInterval(() => {
    progress += 20;
    progressText.textContent = progress < 100 ? `${progress}% · A transferir` : 'Concluído · Guardado na biblioteca';
    if (progress >= 100) {
      clearInterval(timer);
      card.querySelector('.media-meta').textContent = `VÍDEO · ${quality.toUpperCase()}`;
      requestLocalDownload(url, titleFromUrl(url));
      showToast('Transferência concluída — o navegador vai guardá-la localmente.');
    }
  }, 650);
});

function toggleTheme() {
  document.body.classList.toggle('dark');
  document.querySelector('#darkSwitch').checked = document.body.classList.contains('dark');
}
document.querySelector('#themeToggle').addEventListener('click', toggleTheme);
document.querySelector('#darkSwitch').addEventListener('change', toggleTheme);
document.querySelector('#clearCompleted').addEventListener('click', () => { dynamic.innerHTML = ''; showToast('Transferências recentes removidas da lista.'); });
