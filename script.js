const PRODUCT_LIST = [
  { id: 'drinks-mixed', name: 'Drinks', images: ['drink.jpg','drink (2).jpg','drink3.jpg','drink 4.jpg','drink 5.jpg','drink 6.jpg'], category: 'Drinks' },
  { id: 'bags', name: 'Bags Collection', images: ['bag 1.jpg','bag7.jpg','bag 9.jpg','bag 10.jpg'], category: 'Bags' },
  { id: 'toys', name: 'Toys Collection', images: ['toy11.jpg','toy 11.png','toy2.jpg','toy 3.jpg','toy4.jpg','toy 5.jpg'], category: 'Toys' },
  { id: 'curtains', name: 'Bedsheet & Curtain Collection', images: ['bedsheet.jpg','bedsheet1.jpg','bedsheet2.jpg','curtain1.jpg','curtain13.jpg'], category: 'Bedsheet & Curtain' }
];

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = PRODUCT_LIST.map((product) => `
    <article class="product-card" data-images='${JSON.stringify(product.images)}'>
      <div class="product-image-wrap">
        <img class="product-slide-image" src="${product.images[0]}" alt="${product.name}" />
        ${product.images.length > 1 ? `
          <button class="product-prev" type="button" aria-label="Previous picture"><i class="fa-solid fa-arrow-left"></i></button>
          <button class="product-next" type="button" aria-label="Next picture"><i class="fa-solid fa-arrow-right"></i></button>
        ` : ''}
      </div>
      <div class="product-info">
        <div class="product-topline">
          <span class="category-pill">${product.category}</span>
        </div>
        <h3>${product.name}</h3>
        <div class="meta-row">
          <a class="shop-btn" href="contact.html">Request</a>
        </div>
      </div>
    </article>
  `).join('');

  PRODUCT_LIST.forEach((product) => {
    product.images.forEach((image) => {
      const preload = new Image();
      preload.src = image;
    });
  });

  document.querySelectorAll('.product-card').forEach((card) => {
    const images = JSON.parse(card.dataset.images);
    if (images.length < 2) return;

    const image = card.querySelector('.product-slide-image');
    let current = 0;

    function changeProductImage(direction) {
      current = (current + direction + images.length) % images.length;
      image.classList.remove('product-image-visible');
      requestAnimationFrame(() => {
        image.src = images[current];
        image.classList.add('product-image-visible');
      });
    }

    card.querySelector('.product-prev')?.addEventListener('click', () => changeProductImage(-1));
    card.querySelector('.product-next')?.addEventListener('click', () => changeProductImage(1));
    setInterval(() => changeProductImage(1), 3000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  const hero = document.querySelector('.hero');
  if (!hero) return;

  const images = [
    'hero 1.jpg',
    'hero 2.jpg',
    'hero 3.jpg',
    'hero 4.jpg'
  ];
  const slides = Array.from(hero.querySelectorAll('.hero-slide'));
  const nextButton = hero.querySelector('.hero-next');
  const previousButton = hero.querySelector('.hero-prev');
  let current = 0;

  images.forEach((image) => {
    const preload = new Image();
    preload.src = image;
  });

  slides[0].style.backgroundImage = `url('${images[0]}')`;

  function showImage(direction) {
    const incomingIndex = (current + direction + images.length) % images.length;
    const outgoing = slides.find((slide) => slide.classList.contains('hero-slide--active'));
    const incoming = slides.find((slide) => slide !== outgoing);

    incoming.style.backgroundImage = `url('${images[incomingIndex]}')`;
    incoming.classList.add('hero-slide--active');
    outgoing.classList.remove('hero-slide--active');
    current = incomingIndex;
  }

  nextButton?.addEventListener('click', () => showImage(1));
  previousButton?.addEventListener('click', () => showImage(-1));

  const desktop = window.matchMedia('(min-width: 981px)');
  let rotationTimer;

  function startRotation() {
    clearInterval(rotationTimer);
    if (!desktop.matches) {
      rotationTimer = setInterval(() => showImage(1), 3000);
    }
  }

  startRotation();
  desktop.addEventListener('change', startRotation);
});
