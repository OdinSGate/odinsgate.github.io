const filterBar = document.querySelector('.project-filter');
const filterButtons = [...filterBar.querySelectorAll('button')];
const projectCount = document.querySelector('.project-count');
const lightbox = document.querySelector('.lightbox');
const lightboxCaption = lightbox.querySelector('h2');
const lightboxImage = lightbox.querySelector('img');
const lightboxControls = lightbox.querySelector('.gallery-controls');
const lightboxCount = lightbox.querySelector('.gallery-count');
const contactPopover = document.querySelector('.contact-popover');

document.addEventListener('pointerdown', (event) => {
  if (contactPopover.open && !contactPopover.contains(event.target)) contactPopover.open = false;
});

contactPopover.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !contactPopover.open) return;
  event.preventDefault();
  contactPopover.open = false;
  contactPopover.querySelector('summary').focus();
});

const galleries = [...document.querySelectorAll('.case')].map((card) => {
  const drawing = card.querySelector('.drawing');
  const slides = [...drawing.querySelector('template').content.querySelectorAll('a')].map((slide) => ({
    url: slide.getAttribute('href'),
    caption: slide.textContent,
    material: slide.dataset.material,
    width: slide.dataset.width,
    height: slide.dataset.height,
  }));

  return {
    card,
    drawing,
    slides,
    visibleSlides: slides,
    index: 0,
    material: null,
    link: drawing.querySelector('.drawing-link'),
    image: drawing.querySelector('img'),
    caption: drawing.querySelector('figcaption'),
    controls: drawing.querySelector('.gallery-controls'),
    count: drawing.querySelector('.gallery-count'),
  };
});

let openGallery;

function renderGallery(state) {
  const slide = state.visibleSlides[state.index];
  const total = state.visibleSlides.length;
  const position = `${state.index + 1} / ${total}`;

  if (state.link.getAttribute('href') !== slide.url) {
    state.link.href = slide.url;
    state.image.width = Number(slide.width);
    state.image.height = Number(slide.height);
    state.image.src = slide.url;
    state.image.alt = slide.caption;
    state.caption.textContent = slide.caption;
    state.link.setAttribute('aria-label', `Увеличить: ${slide.caption.toLowerCase()}`);
  }
  state.controls.hidden = total < 2;
  state.count.hidden = total < 2;
  state.count.textContent = position;

  if (openGallery === state) {
    lightboxImage.src = slide.url;
    lightboxImage.alt = slide.caption;
    lightboxCaption.textContent = slide.caption;
    lightboxControls.hidden = total < 2;
    lightboxCount.hidden = total < 2;
    lightboxCount.textContent = position;
  }
}

function changeSlide(state, step) {
  const total = state.visibleSlides.length;
  if (total < 2) return;
  state.index = (state.index + step + total) % total;
  renderGallery(state);
}

function connectArrows(container, getGallery) {
  container.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => changeSlide(getGallery(), Number(button.dataset.step)));
  });
  container.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    changeSlide(getGallery(), event.key === 'ArrowLeft' ? -1 : 1);
  });
}

function showProjects(filter) {
  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  });

  const material = filter === 'steel' || filter === 'concrete' ? filter : null;
  let visible = 0;
  for (const state of galleries) {
    const matches = filter === 'all' || state.card.dataset.filters.split(' ').includes(filter);
    state.card.hidden = !matches;
    if (!matches) continue;
    visible += 1;

    if (material !== state.material) {
      state.material = material;
      state.index = 0;
      state.visibleSlides = material ? state.slides.filter((slide) => slide.material === material) : state.slides;
      renderGallery(state);
    }
  }
  projectCount.textContent = `Показано ${visible} из ${galleries.length}`;
}

filterBar.hidden = false;
filterBar.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (button) showProjects(button.dataset.filter);
});

window.addEventListener('hashchange', () => {
  const target = galleries.find(({card}) => card.id === location.hash.slice(1));
  if (target?.card.hidden) {
    showProjects('all');
    target.card.scrollIntoView({block: 'start'});
  }
});

for (const state of galleries) {
  renderGallery(state);
  connectArrows(state.drawing, () => state);
  if (typeof lightbox.showModal === 'function') {
    state.link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openGallery = state;
      renderGallery(state);
      lightbox.showModal();
    });
  }
}

connectArrows(lightbox, () => openGallery);
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target !== lightbox) return;
  const box = lightbox.getBoundingClientRect();
  const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
  if (outside) lightbox.close();
});
lightbox.addEventListener('close', () => {
  const previous = openGallery;
  openGallery = undefined;
  previous?.link.focus({preventScroll: true});
});
