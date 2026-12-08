import { cart } from '../../data/cart.js';
import { getProduct } from '../../data/product.js';
import { getDeliveryOption } from '../../data/deliveryOptions.js';

const money = (amount) => `₦${Math.round(Number(amount)).toLocaleString('en-NG')}`;
export function renderPaymentSummary() {
  const target = document.querySelector('.js-payment-summary');
  if (!target) return;
  let productPrice = 0;
  let shippingPrice = 0;
  let itemCount = 0;
  cart.forEach((item) => {
    const product = getProduct(item.productId);
    if (!product) return;
    productPrice += product.price * item.quantity;
    itemCount += item.quantity;
    shippingPrice += getDeliveryOption(item.deliveryOptionId).price;
  });
  const totalBeforeTax = productPrice + shippingPrice;
  const tax = Math.round(totalBeforeTax * 0.1);
  const total = totalBeforeTax + tax;
  target.innerHTML = `<h2 class="payment-summary-title">Order summary</h2>
    <div class="payment-summary-row"><span>Items (${itemCount})</span><span class="payment-summary-money">${money(productPrice)}</span></div>
    <div class="payment-summary-row"><span>Delivery</span><span class="payment-summary-money">${shippingPrice === 0 ? 'Complimentary' : money(shippingPrice)}</span></div>
    <div class="payment-summary-row"><span>Estimated tax (10%)</span><span class="payment-summary-money">${money(tax)}</span></div>
    <div class="payment-summary-row total-row"><span>Estimated total</span><span class="payment-summary-money">${money(total)}</span></div>
    <button class="place-order-button js-place-order" type="button" ${itemCount === 0 ? 'disabled' : ''}>Continue to place order <span aria-hidden="true">↗</span></button>
    <p class="summary-disclaimer">Delivery and tax are estimates. Your final total is shown before payment.</p>`;
  const placeOrderButton = target.querySelector('.js-place-order');
  placeOrderButton?.addEventListener('click', () => {
    alert('Your bag is ready. Payment and order submission have not been connected yet.');
  });
}
