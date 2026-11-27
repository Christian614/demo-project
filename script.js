const PRODUCT_LIST = [
  { id: 'pic', name: 'Mixed Soft Drink Display', price: 8500, image: 'pic.jpg', category: 'Beverage' },
  { id: 'pic1', name: 'American Cola 6-Pack', price: 4800, image: 'pic1.jpg', category: 'Beverage' },
  { id: 'pic2', name: 'Pepsi Cola 6-Pack', price: 4800, image: 'pic2.jpg', category: 'Beverage' },
  { id: 'pic3', name: 'Coca-Cola Original 6-Pack', price: 5200, image: 'pic3.jpg', category: 'Beverage' },
  { id: 'pic4', name: 'Fruit Soda Combo', price: 4900, image: 'pic4.jpg', category: 'Beverage' },
  { id: 'pic5', name: 'Blue Water Bottle Bundle', price: 6500, image: 'pic5.jpg', category: 'Beverage' },
  { id: 'pic6', name: 'Lemonade Family Pack', price: 7200, image: 'pic6.jpg', category: 'Beverage' },
  { id: 'pic7', name: 'Floral Tote Handbag', price: 6700, image: 'pic7.jpg', category: 'Fashion' },
  { id: 'pic8', name: 'Brown Stripe Curtain Fabric', price: 5900, image: 'pic8.jpg', category: 'Home' },
  { id: 'pic8a', name: 'Pink Unicorn Backpack', price: 6100, image: 'pic8a.png', category: 'Accessories' },
  { id: 'pic9', name: 'Sweet Unicorn Backpack', price: 7000, image: 'pic9.jpg', category: 'Accessories' },
  { id: 'pic10', name: 'Red Bird School Backpack', price: 7600, image: 'pic10.jpg', category: 'Accessories' },
  { id: 'pic11', name: 'Minnie Mouse Pink Phone', price: 5700, image: 'pic11.jpg', category: 'Toys' },
  { id: 'pic11a', name: 'Minnie Mouse Purple Phone', price: 6200, image: 'pic11a.png', category: 'Toys' },
  { id: 'pic12', name: 'Kids Learning Number Phone', price: 7800, image: 'pic12.png', category: 'Toys' },
  { id: 'pic13', name: 'Printed Curtain Panel', price: 6900, image: 'pic13.jpg', category: 'Home' },
  { id: 'original', name: 'Rainbow Unicorn Backpack', price: 7200, image: 'original.png', category: 'Accessories' },
  { id: 'img084028', name: 'Rose Print Curtain Set', price: 5300, image: 'IMG_20250920_084028.jpg', category: 'Home' },
  { id: 'img084158', name: 'Pink Floral Curtain', price: 5400, image: 'IMG_20250920_084158.jpg', category: 'Home' },
  { id: 'img084312', name: 'Golden Panel Curtain', price: 5600, image: 'IMG_20250920_084312.jpg', category: 'Home' },
  { id: 'img091718', name: 'Luxury Floral Curtain', price: 5800, image: 'IMG_20250920_091718.jpg', category: 'Home' },
  { id: 'img091744', name: 'Silk Pink Curtain Fabric', price: 6000, image: 'IMG_20250920_091744.jpg', category: 'Home' },
  { id: 'img091826', name: 'Purple Curtain Panel', price: 6200, image: 'IMG_20250920_091826.jpg', category: 'Home' },
  { id: 'img091831', name: 'Linen Fabric Roll', price: 6400, image: 'IMG_20250920_091831.jpg', category: 'Home' },
  { id: 'img091928', name: 'Vintage Curtain Panel', price: 6600, image: 'IMG_20250920_091928.jpg', category: 'Home' },
  { id: 'img091930', name: 'Garden Print Curtain', price: 6800, image: 'IMG_20250920_091930.jpg', category: 'Home' }
];

function formatCurrency(value) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(value);
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = PRODUCT_LIST.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="product-info">
        <div class="product-topline">
          <span class="category-pill">${product.category}</span>
        </div>
        <h3>${product.name}</h3>
        <div class="meta-row">
          <span class="price">${formatCurrency(product.price)}</span>
          <a class="shop-btn" href="contact.html">Request</a>
        </div>
      </div>
    </article>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      menuToggle.innerHTML = `<i class="fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}" aria-hidden="true"></i>`;
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.site-header')) {
        mobileMenu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      }
    });
  }
});
