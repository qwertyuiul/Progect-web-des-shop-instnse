/* get cart array from localStorage */
function getCart() {
  const saved = localStorage.getItem('bucetshop_cart');
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

/* save cart array to localStorage */
function saveCart(cart) {
  localStorage.setItem('bucetshop_cart', JSON.stringify(cart));
  updateCartCount();
}

/* update number next to Cart in navbar */
function updateCartCount() {
  const countSpan = document.getElementById('cart-count');
  if (!countSpan) {
    return;
  }
  const cart = getCart();
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].qty;
  }
  countSpan.textContent = total > 0 ? '(' + total + ')' : '';
}

/* add a product to cart */
function addToCart(id, name, price, image, qty) {
  const cart = getCart();
  const amount = parseInt(qty, 10) || 1;
  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty += amount;
      found = true;
      break;
    }
  }

  if (!found) {
    cart.push({
      id: id,
      name: name,
      price: Number(price),
      image: image,
      qty: amount
    });
  }

  saveCart(cart);

  const msg = document.getElementById('cart-message');
  if (msg) {
    msg.textContent = name + ' added to cart.';
    msg.classList.remove('d-none');
  }
}

/* display items on cart page */
function showCart() {
  const list = document.getElementById('cart-items');
  const totalSpan = document.getElementById('cart-total');
  const emptyBox = document.getElementById('cart-empty');
  const summaryBox = document.getElementById('cart-summary');

  if (!list || !totalSpan) {
    return;
  }

  const cart = getCart();
  list.innerHTML = '';

  if (cart.length === 0) {
    list.classList.add('d-none');
    summaryBox.classList.add('d-none');
    emptyBox.classList.remove('d-none');
    return;
  }

  list.classList.remove('d-none');
  summaryBox.classList.remove('d-none');
  emptyBox.classList.add('d-none');

  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    total += item.price * item.qty;

    const row = document.createElement('div');
    row.className = 'cart-item d-flex flex-wrap justify-content-between align-items-center gap-3';
    row.innerHTML =
      '<div class="d-flex align-items-center gap-3">' +
        '<img src="' + item.image + '" alt="' + item.name + '" class="cart-thumb">' +
        '<div>' +
          '<div class="fw-bold">' + item.name + '</div>' +
          '<div class="price-text">&euro;' + item.price.toFixed(2) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="d-flex align-items-center gap-2">' +
        '<label for="qty-' + i + '" class="mb-0 small">Quantity</label>' +
        '<input id="qty-' + i + '" type="number" min="1" max="50" value="' + item.qty + '" class="form-control form-control-sm qty-box" data-index="' + i + '">' +
        '<button type="button" class="btn-secondary-box remove-btn" data-index="' + i + '">Remove</button>' +
      '</div>';
    list.appendChild(row);
  }

  totalSpan.textContent = total.toFixed(2);

  /* change quantity */
  const qtyInputs = list.querySelectorAll('.qty-box');
  qtyInputs.forEach((input) => {
    input.addEventListener('change', function () {
      const index = Number(this.dataset.index);
      const newQty = parseInt(this.value, 10);
      const updated = getCart();
      if (newQty > 0) {
        updated[index].qty = newQty;
        saveCart(updated);
        showCart();
      }
    });
  });

  /* remove item */
  const removeBtns = list.querySelectorAll('.remove-btn');
  removeBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      const index = Number(this.dataset.index);
      const updated = getCart();
      updated.splice(index, 1);
      saveCart(updated);
      showCart();
    });
  });
}

/* display order sumary on checkout page */
function showCheckout() {
  const list = document.getElementById('checkout-list');
  const totalSpan = document.getElementById('checkout-total');
  const form = document.getElementById('checkout-form');
  const doneBox = document.getElementById('checkout-done');

  if (!list || !totalSpan || !form) {
    return;
  }

  const cart = getCart();
  let total = 0;
  list.innerHTML = '';

  for (let i = 0; i < cart.length; i++) {
    const sub = cart[i].price * cart[i].qty;
    total += sub;
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between';
    li.textContent = cart[i].name + ' x ' + cart[i].qty + ' - €' + sub.toFixed(2);
    list.appendChild(li);
  }

  totalSpan.textContent = total.toFixed(2);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    saveCart([]);
    form.classList.add('d-none');
    doneBox.classList.remove('d-none');
  });
}

/* handle login register and contact forms */
function setupForms() {
  const userEmail = localStorage.getItem('bucetshop_user');
  const authNav = document.getElementById('auth-nav');
  if (authNav && userEmail) {
    authNav.innerHTML = '<a href="#" id="logout-link" class="nav-link-custom">Logout (' + userEmail + ')</a>';
    document.getElementById('logout-link').addEventListener('click', function (e) {
      e.preventDefault();
      localStorage.removeItem('bucetshop_user');
      window.location.reload();
    });
  }

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      localStorage.setItem('bucetshop_user', email);
      window.location.href = '/shop';
    });
  }

  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = document.getElementById('reg-email').value;
      localStorage.setItem('bucetshop_user', email);
      window.location.href = '/shop';
    });
  }

  const contactForm = document.getElementById('contact-form');
  const contactMsg = document.getElementById('contact-msg');
  if (contactForm && contactMsg) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactForm.reset();
      contactMsg.classList.remove('d-none');
    });
  }
}

document.addEventListener('DOMContentLoaded', function () {
  updateCartCount();

  const addButtons = document.querySelectorAll('.add-cart-btn');
  addButtons.forEach((btn) => {
    btn.addEventListener('click', function () {
      const qtyInput = document.getElementById('product-qty');
      const qty = qtyInput ? qtyInput.value : 1;
      addToCart(this.dataset.id, this.dataset.name, this.dataset.price, this.dataset.image, qty);
    });
  });

  showCart();
  showCheckout();
  setupForms();
});
