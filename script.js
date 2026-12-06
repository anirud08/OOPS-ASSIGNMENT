const products = [
  { id: 1, name: 'Everyday sneakers', detail: 'Sand · EU 38', price: 2499, icon: '◒', art: '' },
  { id: 2, name: 'Canvas tote bag', detail: 'Moss green · One size', price: 899, icon: '◰', art: 'art-2' }
];
let cart = [{ ...products[0], qty: 1 }, { ...products[1], qty: 1 }];
let paymentMethod = 'upi';
const methods = {
  upi: { label: 'UPI', title: 'UPI selected', text: "You'll be able to enter your UPI ID at checkout.", icon: '↗' },
  card: { label: 'card', title: 'Card selected', text: 'Your card details would be entered securely at checkout.', icon: '▤' },
  wallet: { label: 'wallet', title: 'Wallet selected', text: 'Your wallet balance would be checked before payment.', icon: '▰' }
};
const formatINR = value => `₹${value.toLocaleString('en-IN')}`;
const cartItems = document.getElementById('cart-items');

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('cart-count').textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
  document.getElementById('subtotal').textContent = formatINR(total);
  document.getElementById('total').textContent = formatINR(total);
  document.getElementById('pay-label').textContent = `Pay ${formatINR(total)} with ${methods[paymentMethod].label}`;
  cartItems.innerHTML = cart.length ? cart.map(item => `
    <article class="cart-item">
      <div class="item-art ${item.art}" aria-hidden="true">${item.icon}</div>
      <div class="item-info"><b>${item.name}</b><small>${item.detail}</small>
        <div class="qty-stepper"><button data-action="minus" data-id="${item.id}" aria-label="Remove one ${item.name}" type="button">−</button><span>${item.qty}</span><button data-action="plus" data-id="${item.id}" aria-label="Add one ${item.name}" type="button">+</button></div>
      </div><span class="item-price">${formatINR(item.price * item.qty)}</span>
    </article>`).join('') : '<div class="empty-cart">Your cart is empty. Add something you love.</div>';
}

function setMethod(method) {
  paymentMethod = method;
  document.querySelectorAll('.payment-option').forEach(button => {
    const selected = button.dataset.method === method;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-checked', String(selected));
  });
  const selected = methods[method];
  document.querySelector('#method-detail .detail-icon').textContent = selected.icon;
  document.querySelector('#method-detail b').textContent = selected.title;
  document.querySelector('#method-detail small').textContent = selected.text;
  renderCart();
}

cartItems.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const id = Number(button.dataset.id);
  const item = cart.find(entry => entry.id === id);
  if (button.dataset.action === 'plus') item.qty += 1;
  if (button.dataset.action === 'minus') item.qty -= 1;
  cart = cart.filter(entry => entry.qty > 0);
  renderCart();
});
document.getElementById('add-item').addEventListener('click', () => {
  const extra = products[2] || { id: 3, name: 'Ceramic coffee cup', detail: 'Cloud white · 300 ml', price: 649, icon: '◉', art: 'art-3' };
  products[2] = extra;
  const item = cart.find(entry => entry.id === extra.id);
  if (item) item.qty += 1;
  else cart.push({ ...extra, qty: 1 });
  renderCart();
});
document.getElementById('clear-cart').addEventListener('click', () => { cart = []; renderCart(); });
document.querySelectorAll('.payment-option').forEach(button => button.addEventListener('click', () => setMethod(button.dataset.method)));
document.getElementById('pay-button').addEventListener('click', () => {
  const success = document.getElementById('checkout-success');
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('success-copy').textContent = total ? `${formatINR(total)} demo order paid with ${methods[paymentMethod].label.toUpperCase()}.` : 'Add an item to your cart before checking out.';
  if (total) cart = [];
  renderCart();
  success.classList.add('show');
});
document.getElementById('dismiss-success').addEventListener('click', () => document.getElementById('checkout-success').classList.remove('show'));
renderCart();
