// ==========================================
// 1. CARGA Y MANEJO DE LA CARRETILLA
// ==========================================
let cart = JSON.parse(localStorage.getItem('cart_items')) || [];

function saveCartToStorage() {
  localStorage.setItem('cart_items', JSON.stringify(cart));
}

function addToCart(productId) {
  // Se apoya en la lista 'products' declarada en script.js
  if (typeof products === 'undefined') {
    console.error("Error: La lista de productos no está cargada.");
    return;
  }

  const product = products.find(p => p.id === productId);
  if (!product) return;

  const itemIndex = cart.findIndex(item => item.id === productId);

  if (itemIndex > -1) {
    cart[itemIndex].qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCartToStorage();
  updateCartUI();
  toggleCart(true); // Abre el panel lateral al agregar
}

function changeQty(productId, delta) {
  const itemIndex = cart.findIndex(item => item.id === productId);
  if (itemIndex > -1) {
    cart[itemIndex].qty += delta;
    if (cart[itemIndex].qty <= 0) {
      cart.splice(itemIndex, 1);
    }
  }
  saveCartToStorage();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCartToStorage();
  updateCartUI();
}

// ==========================================
// 2. ACTUALIZACIÓN DE LA INTERFAZ DE USUARIO (UI)
// ==========================================
function updateCartUI() {
  const cartCountEl = document.getElementById('cartCount');
  const cartTotalEl = document.getElementById('cartTotal');
  const cartItemsContainer = document.getElementById('cartItems');

  // Actualizar contador del ícono
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartCountEl) cartCountEl.textContent = totalCount;

  // Actualizar monto total
  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  if (cartTotalEl) cartTotalEl.textContent = `$${totalAmount.toFixed(2)}`;

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-msg">Tu carretilla está vacía.</p>';
    return;
  }

  // Dibujar los productos
  cartItemsContainer.innerHTML = '';
  cart.forEach(item => {
    const cartItemEl = document.createElement('div');
    cartItemEl.className = 'cart-item';
    cartItemEl.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>$${item.price.toFixed(2)} c/u</span>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
      </div>
    `;
    cartItemsContainer.appendChild(cartItemEl);
  });
}

// ==========================================
// 3. CONTROL DEL PANEL Y FUNCIÓN DE CHECKOUT
// ==========================================
function toggleCart(open) {
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');

  if (!cartDrawer || !cartOverlay) return;

  if (open) {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
  } else {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
  }
}

function checkout() {
  if (cart.length === 0) {
    alert("Agrega al menos un producto a la carretilla para continuar.");
    return;
  }

  // Número de teléfono limpio (String entre comillas, sin +, sin espacios)
  const phoneNumber = "50364269847"; 

  // Construir mensaje
  let message = "🛒 *¡Hola! Quisiera realizar el siguiente pedido:* \n\n";

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    message += `${index + 1}. *${item.name}*\n`;
    message += `   • Cantidad: ${item.qty}\n`;
    message += `   • Subtotal: $${subtotal.toFixed(2)}\n\n`;
  });

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  message += `💳 *Total estimado:* $${totalAmount.toFixed(2)}\n\n`;
  message += "📌 *Por favor indíquenme el total final con envío y las formas de pago disponibles.* ¡Muchas gracias!";

  // Generar URL y redirigir
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${64269847}?text=${encodedMessage}`;

  window.open(whatsappUrl, '_blank');

  // Limpiar carrito tras generar la orden
  cart = [];
  saveCartToStorage();
  updateCartUI();
  toggleCart(false);
}

// Escuchadores de eventos para abrir/cerrar
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();

  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartOverlay = document.getElementById('cartOverlay');

  if (openCartBtn) openCartBtn.addEventListener('click', () => toggleCart(true));
  if (closeCartBtn) closeCartBtn.addEventListener('click', () => toggleCart(false));
  if (cartOverlay) cartOverlay.addEventListener('click', () => toggleCart(false));
});