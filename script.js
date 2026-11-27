const PRODUCT_LIST = [
  { id: 'drinks', name: 'Drinks', images: ['drink.jpg','drink (2).jpg','drink3.jpg','drink 4.jpg','drink 5.jpg','drink 6.jpg'], category: 'Drinks' },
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
          <button class="product-prev" type="button" aria-label="Previous picture"><i class="fa-solid fa-chevron-left"></i></button>
          <button class="product-next" type="button" aria-label="Next picture"><i class="fa-solid fa-chevron-right"></i></button>
        ` : ''}
      </div>
      <div class="product-info">
        <div class="product-topline">
          <span class="category-pill">${product.category}</span>
        </div>
        <h3>${product.name}</h3>
        <div class="meta-row">
          <a class="shop-btn" href="contact.html?item=${encodeURIComponent(product.name)}">Request</a>
        </div>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('.product-card').forEach((card) => {
    const images = JSON.parse(card.dataset.images);
    if (images.length < 2) return;

    const image = card.querySelector('.product-slide-image');
    let current = 0;

    function changeProductImage(direction) {
      current = (current + direction + images.length) % images.length;
      image.src = images[current];
    }

    card.querySelector('.product-prev')?.addEventListener('click', () => changeProductImage(-1));
    card.querySelector('.product-next')?.addEventListener('click', () => changeProductImage(1));
    setInterval(() => changeProductImage(1), 3000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    function closeMenu() {
      mobileMenu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
      menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    }

    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = !mobileMenu.classList.contains('is-open');
      mobileMenu.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      menuToggle.innerHTML = `<i class="fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}" aria-hidden="true"></i>`;
    });

    document.addEventListener('click', (event) => {
      const header = document.querySelector('.site-header');
      if (header && !event.composedPath().includes(header)) {
        closeMenu();
      }
    });
  }

  const whatsappForm = document.getElementById('whatsappForm');
  if (whatsappForm) {
    const requestedItem = new URLSearchParams(window.location.search).get('item');
    if (requestedItem) {
      const contactMessage = document.getElementById('contactMessage');
      contactMessage.value = `I would like to request: ${requestedItem}\n`;
    }

    whatsappForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !message) return;

      const requestedItem = new URLSearchParams(window.location.search).get('item');
      const itemLine = requestedItem ? `Requested item: ${requestedItem}\n\n` : '';
      const text = `Hello Mummy-Ejiro's Store, my name is ${name}.\nEmail: ${email}\n\n${itemLine}${message}`;
      window.open(`https://wa.me/2348147627022?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
  }
});
