import { cart, addTocart } from '../data/cart.js';
import { products, getProductCategory } from '../data/product.js';

const hamburger = document.getElementById('hamburger');
const categoryMenu = document.getElementById('categoryMenu');
const menuScrim = document.getElementById('menuScrim');
const closeMenuButton = document.getElementById('closeMenu');
const searchInput = document.getElementById('productSearch');
const productGrid = document.querySelector('.js-product-grid');
const noResults = document.getElementById('noResults');
const resultsCount = document.getElementById('resultsCount');
const toast = document.getElementById('cartToast');
let activeCategory = localStorage.getItem('selectedCategory') || 'all';
let toastTimeout;

function openMenu(open) {
  categoryMenu.classList.toggle('active', open);
  menuScrim.classList.toggle('active', open);
  document.body.classList.toggle('menu-open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Close categories' : 'Open categories');
}
hamburger.addEventListener('click', () => openMenu(!categoryMenu.classList.contains('active')));
closeMenuButton.addEventListener('click', () => openMenu(false));
menuScrim.addEventListener('click', () => openMenu(false));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') openMenu(false); });

function formatPrice(price) { return `₦${Number(price).toLocaleString('en-NG')}`; }
function renderProducts() {
  const query = (searchInput.value || '').trim().toLowerCase();
  const filtered = products.filter((product) => {
    const category = getProductCategory(product);
    const matchesCategory = activeCategory === 'all' || category === activeCategory || (activeCategory === 'occasionwear' && /bridal|dinner|gown/.test(product.name.toLowerCase()));
    const matchesQuery = !query || `${product.name} Thrills Couture ${category}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
  productGrid.innerHTML = filtered.map((product) => `
    <article class="product-card" data-category="${getProductCategory(product)}">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" onerror="this.style.opacity='.25';this.alt='Product image unavailable'">
        <span class="product-tag">${getCategoryLabel(getProductCategory(product))}</span>
        <button class="quick-add js-add-cart" type="button" data-product-id="${product.id}">Add to bag <span aria-hidden="true">＋</span></button>
      </div>
      <p class="product-brand">Thrills Couture</p>
      <h3 class="product-name">${escapeHTML(product.name)}</h3>
      <p class="price">${formatPrice(product.price)}</p>
    </article>`).join('');
  noResults.hidden = filtered.length > 0;
  resultsCount.textContent = `${String(filtered.length).padStart(2, '0')} PIECES TO DISCOVER`;
  document.querySelectorAll('.filter-btn, .category-option').forEach((button) => {
    button.classList.toggle('active', button.dataset.category === activeCategory);
  });
}
function getCategoryLabel(category) { return ({ fabrics: 'Fabrics & materials', womenswear: "Ladies' wear", occasionwear: 'Occasionwear', accessories: 'Accessories' })[category] || 'The collection'; }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char])); }
function refreshCartQuantity() {
  const quantity = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  document.querySelectorAll('.js-cart-quantity').forEach((element) => { element.textContent = quantity; });
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2300);
}

document.querySelectorAll('.filter-btn, .category-option').forEach((button) => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.category || 'all';
    localStorage.setItem('selectedCategory', activeCategory);
    renderProducts();
    if (button.classList.contains('category-option')) {
      openMenu(false);
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    }
  });
});
searchInput.addEventListener('input', renderProducts);
document.getElementById('resetSearch').addEventListener('click', () => {
  searchInput.value = '';
  activeCategory = 'all';
  localStorage.setItem('selectedCategory', 'all');
  renderProducts();
});
productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.js-add-cart');
  if (!button) return;
  addTocart(button.dataset.productId);
  refreshCartQuantity();
  showToast('Added to your bag');
  button.innerHTML = 'Added <span aria-hidden="true">✓</span>';
  window.setTimeout(() => { if (button.isConnected) button.innerHTML = 'Add to bag <span aria-hidden="true">＋</span>'; }, 1000);
});
document.getElementById('currentYear').textContent = new Date().getFullYear();
renderProducts();
refreshCartQuantity();
