(() => {
  const dialog = document.querySelector('.bim-dialog');
  if (typeof dialog.showModal !== 'function') return;

  const title = dialog.querySelector('h2');
  const viewport = dialog.querySelector('.bim-viewport');
  const fallback = dialog.querySelector('.bim-fallback');
  const controls = dialog.querySelector('.bim-controls');
  const help = dialog.querySelector('#bim-help');
  const status = dialog.querySelector('.bim-status');
  let modulePromise;
  let active;

  function decode(element) {
    return Uint8Array.from(atob(element.textContent.trim()), (character) => character.charCodeAt(0));
  }

  function loadViewerModule() {
    if (!modulePromise) {
      const bundle = document.getElementById('offline-bim-viewer');
      const bundleUrl = bundle ? URL.createObjectURL(new Blob([decode(bundle)], {type: 'text/javascript'})) : null;
      modulePromise = import(bundleUrl ?? './bim-viewer.js').catch((error) => {
        modulePromise = undefined;
        throw error;
      }).finally(() => {
        if (bundleUrl) URL.revokeObjectURL(bundleUrl);
      });
    }
    return modulePromise;
  }

  function showPoster(message) {
    viewport.removeAttribute('aria-busy');
    fallback.hidden = false;
    controls.hidden = help.hidden = true;
    viewport.tabIndex = -1;
    status.hidden = false;
    status.textContent = message;
  }

  async function openModel(button) {
    const model = button.dataset.model;
    const session = {button, controller: new AbortController(), player: null};
    active = session;
    title.textContent = button.dataset.title;
    fallback.src = button.closest('.bim-card').querySelector('.bim-poster img').src;
    showPoster('Загружаю 3D-модель…');
    viewport.setAttribute('aria-busy', 'true');
    dialog.showModal();

    try {
      const viewer = await loadViewerModule();
      if (session.controller.signal.aborted) return;
      const embedded = document.getElementById(`offline-model-${model}`);
      const input = embedded ? decode(embedded) : `./bim/${model}.glb.gz`;
      session.player = await viewer.createBimViewer(viewport, input, session.controller.signal, () => {
        if (active !== session) return;
        session.player?.dispose();
        session.player = null;
        showPoster('Браузер потерял доступ к 3D. Здесь доступен изометрический вид модели.');
      });
      if (active !== session) {
        session.player.dispose();
        return;
      }
      viewport.removeAttribute('aria-busy');
      status.textContent = '';
      fallback.hidden = status.hidden = true;
      controls.hidden = help.hidden = false;
      viewport.tabIndex = 0;
    } catch (error) {
      if (session.controller.signal.aborted) return;
      console.error('Could not open BIM viewer', error);
      showPoster('3D-просмотр не загрузился. Здесь доступен изометрический вид модели.');
    }
  }

  document.querySelectorAll('.bim-open').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => openModel(button));
  });
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  controls.querySelector('[data-action="out"]').addEventListener('click', () => active?.player?.zoom(.8));
  controls.querySelector('[data-action="in"]').addEventListener('click', () => active?.player?.zoom(1.25));
  controls.querySelector('[data-action="reset"]').addEventListener('click', () => active?.player?.reset());

  viewport.addEventListener('keydown', (event) => {
    const player = active?.player;
    if (!player || event.ctrlKey || event.metaKey || event.altKey) return;
    const commands = {
      ArrowLeft: () => player.rotate(-.16, 0),
      ArrowRight: () => player.rotate(.16, 0),
      ArrowUp: () => player.rotate(0, -.16),
      ArrowDown: () => player.rotate(0, .16),
      '+': () => player.zoom(1.25),
      '-': () => player.zoom(.8),
      Home: () => player.reset(),
    };
    if (!Object.hasOwn(commands, event.key)) return;
    event.preventDefault();
    commands[event.key]();
  });

  dialog.addEventListener('close', () => {
    const previous = active;
    active = undefined;
    previous?.controller.abort();
    previous?.player?.dispose();
    previous?.button.focus({preventScroll: true});
  });
})();
