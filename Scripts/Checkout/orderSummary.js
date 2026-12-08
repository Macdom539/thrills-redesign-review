import { cart, removeFromCart, updateCartQuantity, updateDeliveryOption } from '../../data/cart.js';
import { getProduct } from '../../data/product.js';
import { deliveryOptions, getDeliveryOption } from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';

const money = (amount) => `₦${Number(amount).toLocaleString('en-NG', { maximumFractionDigits: 2 })}`;
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function deliveryOptionsHTML(product, cartItem) {
  return `<div class="delivery-options"><p class="delivery-options-title">Delivery preference</p>${deliveryOptions.map((option) => {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + option.deliveryDays);
    const dateLabel = deliveryDate.toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric' });
    return `<label class="delivery-option"><input type="radio" class="delivery-option-input" name="delivery-${product.id}" data-product-id="${product.id}" data-delivery-option-id="${option.id}" ${option.id === cartItem.deliveryOptionId ? 'checked' : ''}><span><span class="delivery-option-date">${dateLabel} · ${option.deliveryDays} day${option.deliveryDays === 1 ? '' : 's'}</span><span class="delivery-option-price">${option.price === 0 ? 'Complimentary delivery' : `${money(option.price)} delivery fee`}</span></span></label>`;
  }).join('')}</div>`;
}

export function renderOrderSummary() {
  const container = document.querySelector('.js-order-summary');
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const countNode = document.querySelector('.js-item-qty');
  if (countNode) countNode.textContent = itemCount;

  const validItems = cart.map((item) => ({ item, product: getProduct(item.productId) })).filter(({ product }) => product);
  if (!validItems.length) {
    container.innerHTML = `<div class="empty-cart"><div class="empty-cart-mark">✳</div><h2>Your bag is taking a little breather.</h2><p>Explore the collection and find something that feels like you.</p><a href="index.html">Explore the collection ↗</a></div>`;
    renderPaymentSummary();
    return;
  }

  container.innerHTML = validItems.map(({ item, product }) => {
    const option = getDeliveryOption(item.deliveryOptionId);
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + option.deliveryDays);
    const deliveryLabel = deliveryDate.toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric' });
    return `<article class="cart-item-container" data-product-id="${product.id}">
      <div class="delivery-date">Estimated arrival: ${deliveryLabel}</div>
      <div class="cart-item-details-grid">
        <img class="product-image" src="${product.image}" alt="${escapeHTML(product.name)}" onerror="this.style.opacity='.25';this.alt='Product image unavailable'">
        <div class="cart-item-details">
          <h2 class="product-name">${escapeHTML(product.name)}</h2>
          <p class="product-price">${money(product.price)}</p>
          <div class="product-quantity"><span>Quantity</span><div class="quantity-control"><input class="quantity-input js-quantity-input" type="number" min="1" max="99" step="1" value="${item.quantity}" aria-label="Quantity for ${escapeHTML(product.name)}" data-product-id="${product.id}"><button type="button" class="quantity-action js-update-quantity" data-product-id="${product.id}">Update</button></div><button type="button" class="delete-quantity-link js-delete-link" data-product-id="${product.id}">Remove</button></div>
        </div>
      </div>${deliveryOptionsHTML(product, item)}
    </article>`;
  }).join('');

  container.querySelectorAll('.js-update-quantity').forEach((button) => button.addEventListener('click', () => {
    const id = button.dataset.productId;
    const input = container.querySelector(`.js-quantity-input[data-product-id="${id}"]`);
    const quantity = Number(input.value);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      input.setCustomValidity('Enter a quantity from 1 to 99.'); input.reportValidity(); input.setCustomValidity(''); return;
    }
    updateCartQuantity(id, quantity);
    renderOrderSummary();
  }));
  container.querySelectorAll('.js-quantity-input').forEach((input) => input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') container.querySelector(`.js-update-quantity[data-product-id="${input.dataset.productId}"]`).click();
  }));
  container.querySelectorAll('.js-delete-link').forEach((button) => button.addEventListener('click', () => {
    removeFromCart(button.dataset.productId);
    renderOrderSummary();
  }));
  container.querySelectorAll('.delivery-option-input').forEach((input) => input.addEventListener('change', () => {
    updateDeliveryOption(input.dataset.productId, input.dataset.deliveryOptionId);
    renderOrderSummary();
  }));
  renderPaymentSummary();
}
