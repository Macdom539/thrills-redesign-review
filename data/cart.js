const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
export let cart = Array.isArray(storedCart) ? storedCart.map((item) => ({
  productId: item.productId,
  quantity: Math.max(1, Number(item.quantity) || 1),
  deliveryOptionId: item.deliveryOptionId || item.deliveryOptonId || item.deliveryOptoinId || '1'
})) : [];

export function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function addTocart(productId) {
  const matchingItem = cart.find((item) => item.productId === productId);
  if (matchingItem) matchingItem.quantity += 1;
  else cart.push({ productId, quantity: 1, deliveryOptionId: '1' });
  saveToStorage();
}

export function removeFromCart(productId) {
  cart = cart.filter((item) => item.productId !== productId);
  saveToStorage();
}

export function updateCartQuantity(productId, quantity) {
  const matchingItem = cart.find((item) => item.productId === productId);
  const parsedQuantity = Math.floor(Number(quantity));
  if (!matchingItem) return false;
  if (!Number.isFinite(parsedQuantity) || parsedQuantity < 1) return false;
  matchingItem.quantity = Math.min(parsedQuantity, 99);
  saveToStorage();
  return true;
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  const matchingItem = cart.find((item) => item.productId === productId);
  if (!matchingItem) return;
  matchingItem.deliveryOptionId = deliveryOptionId;
  saveToStorage();
}
