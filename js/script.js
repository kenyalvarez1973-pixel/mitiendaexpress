// ==========================================
// 1. BASE DE DATOS LOCAL DE PRODUCTOS
// ==========================================
const products = [
  // Categoría: Hogar
  {
    id: 1,
    name: "Cafetera Programable de Goteo",
    category: "hogar",
    price: 40.00,
    desc: "Capacidad para 12 tazas con filtro permanente lavable.",
    image: "img/cafetera.jpeg"
  },
  {
    id: 2,
    name: "Lámpara LED de Escritorio",
    category: "hogar",
    price: 18.00,
    desc: "Brillo regulable, cuello flexible y puerto de carga USB.",
    image: "img/lampara.jpeg"
  },
  {
    id: 3,
    name: "Juego de Sábanas Algodón",
    category: "hogar",
    price: 35.00,
    desc: "Sábanas suaves y transpirables para cama matrimonial.",
    image: "img/set cama.jpeg"
  },
  {
    id: 4,
    name: "Juego de Utensilios de Cocina",
    category: "hogar",
    price: 28.00,
    desc: "Silicona resistente al calor con mangos de madera.",
    image: "img/utensilios.jpeg"
  },

  // Categoría: Tecnología
  {
    id: 5,
    name: "Audífonos Inalámbricos Bluetooth",
    category: "tecnologia",
    price: 25.00,
    desc: "Cancelación de ruido pasiva y batería de hasta 20 horas.",
    image: "img/audifonos.jpeg"
  },
  {
    id: 6,
    name: "Teclado Mecánico RGB",
    category: "tecnologia",
    price: 45.00,
    desc: "Teclas retroiluminadas y respuesta táctil rápida para escritura o juegos.",
    image: "img/teclado.jpeg"
  },

  // Categoría: Ropa
  {
    id: 7,
    name: "Camiseta Casual 100% Algodón",
    category: "ropa",
    price: 15.00,
    desc: "Corte moderno, fresca y disponible en varias tallas.",
    image: "img/camisetas.jpeg"
  },
  {
    id: 8,
    name: "Chaqueta Impermeable Ligera",
    category: "ropa",
    price: 50.00,
    desc: "Protección contra lluvia y viento con bolsillos térmicos.",
    image: "img/chac imper.jpeg"
  },

  // Categoría: Accesorios
  {
    id: 9,
    name: "Reloj Inteligente Deportivo",
    category: "accesorios",
    price: 35.00,
    desc: "Monitoreo de ritmo cardíaco, pasos y notificaciones.",
    image: "img/reloj.jpeg"
  },
  {
    id: 10,
    name: "Mochila Impermeable Laptop",
    category: "accesorios",
    price: 30.00,
    desc: "Compartimento acolchado para laptops de hasta 15.6 pulgadas.",
    image: "img/mochila.jpeg"
  }
];

// Cargar la carretilla desde localStorage si existe
let cart = JSON.parse(localStorage.getItem('cart_items')) || [];

// ==========================================
// 2. REFERENCIAS A ELEMENTOS DEL DOM
// ==========================================

const productsGrid = document.getElementById('productsGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');

// ==========================================
// 3. RENDERIZADO DE PRODUCTOS
// ==========================================

function renderServices(filter = 'todos') {

  if (!productsGrid) return;

  productsGrid.innerHTML = '';

  const filteredProducts =
    (filter === 'todos' || filter === 'all')
      ? products
      : products.filter(
          p => p.category.toLowerCase() === filter.toLowerCase()
        );

  if (filteredProducts.length === 0) {

    productsGrid.innerHTML =
      '<p class="empty-msg">No hay productos disponibles en esta categoría.</p>';

    return;
  }

  filteredProducts.forEach(product => {

    const card = document.createElement('article');

    card.className = 'service-card';

    card.innerHTML = `

      <img
        src="${product.image}"
        alt="${product.name}"
        class="product-image">

      <span class="service-category-tag">
        ${product.category}
      </span>

      <h3>${product.name}</h3>

      <p>${product.desc}</p>

      <div class="price-row">

        <span class="price">
          $${product.price.toFixed(2)}
        </span>

        <button
          class="add-to-cart-btn"
          onclick="addToCart(${product.id})">

          + Agregar

        </button>

      </div>

    `;

    productsGrid.appendChild(card);

  });

}
// ==========================================
// 4. LÓGICA Y PERSISTENCIA DE LA CARRETILLA
// ==========================================

function saveCartToStorage() {
  localStorage.setItem('cart_items', JSON.stringify(cart));
}

function addToCart(productId) {

  const itemIndex = cart.findIndex(item => item.id === productId);

  if (itemIndex > -1) {

    cart[itemIndex].qty += 1;

  } else {

    const product = products.find(p => p.id === productId);

    if (product) {
      cart.push({
        ...product,
        qty: 1
      });
    }

  }

  saveCartToStorage();

  updateCartUI();

  toggleCart(true);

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

function updateCartUI() {

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

  if (cartCountEl) {
    cartCountEl.textContent = totalCount;
  }

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (cartTotalEl) {
    cartTotalEl.textContent = `$${totalAmount.toFixed(2)}`;
  }

  if (!cartItemsContainer) return;

  if (cart.length === 0) {

    cartItemsContainer.innerHTML =
      '<p class="empty-msg">Tu carretilla está vacía.</p>';

    return;
  }

  cartItemsContainer.innerHTML = '';

  cart.forEach(item => {

    const cartItemEl = document.createElement('div');

    cartItemEl.className = 'cart-item';

    cartItemEl.innerHTML = `

      <img
        src="${item.image}"
        alt="${item.name}"
        class="cart-product-image">

      <div class="cart-item-info">

        <h4>${item.name}</h4>

        <span>$${item.price.toFixed(2)} c/u</span>

      </div>

      <div class="cart-item-controls">

        <button
          class="qty-btn"
          onclick="changeQty(${item.id}, -1)">
          -
        </button>

        <span>${item.qty}</span>

        <button
          class="qty-btn"
          onclick="changeQty(${item.id}, 1)">
          +
        </button>

        <button
          class="remove-btn"
          onclick="removeFromCart(${item.id})">
          🗑️
        </button>

      </div>

    `;

    cartItemsContainer.appendChild(cartItemEl);

  });

}
// ==========================================
// 5. CONTROL DEL PANEL DE CARRETILLA
// ==========================================

function toggleCart(show = null) {

  if (!cartPanel) return;

  if (show === true) {

    cartPanel.classList.add("active");

  } else if (show === false) {

    cartPanel.classList.remove("active");

  } else {

    cartPanel.classList.toggle("active");

  }

}


// Botón abrir carretilla
if (cartBtn) {

  cartBtn.addEventListener("click", () => {

    toggleCart();

  });

}


// Botón cerrar carretilla
if (closeCartBtn) {

  closeCartBtn.addEventListener("click", () => {

    toggleCart(false);

  });

}



// ==========================================
// 6. FINALIZAR PEDIDO
// ==========================================

async function checkout() {


  if (cart.length === 0) {

    alert("Tu carretilla está vacía.");

    return;

  }


  const customerName = prompt(
    "Ingrese su nombre:"
  );


  if (!customerName) {

    alert("Debe ingresar su nombre.");

    return;

  }



  const total = cart.reduce(
    (sum, item) => sum + (item.price * item.qty),
    0
  );



  const order = {

    cliente: customerName,

    total: total,

    estado: "Pendiente",

    fecha: new Date()

  };



  try {


    // Guardar pedido en Supabase

    const { data, error } = await supabaseClient

      .from("pedidos")

      .insert([order])

      .select();



    if (error) {

      console.error(error);

      alert(
        "Error al guardar el pedido."
      );

      return;

    }



    const pedidoId = data[0].id;



    // Guardar detalle del pedido

    const detalles = cart.map(item => ({

      pedido_id: pedidoId,

      producto_id: item.id,

      cantidad: item.qty,

      precio: item.price

    }));



    const { error: detalleError } = await supabaseClient

      .from("detalle_pedidos")

      .insert(detalles);



    if (detalleError) {

      console.error(detalleError);

      alert(
        "Error guardando detalles del pedido."
      );

      return;

    }



    alert(
      "Pedido realizado correctamente."
    );


    cart = [];


    saveCartToStorage();


    updateCartUI();


    toggleCart(false);



  } catch (error) {


    console.error(error);


    alert(
      "Ocurrió un problema."
    );


  }


}



// Botón confirmar pedido

if (checkoutBtn) {

  checkoutBtn.addEventListener(
    "click",
    checkout
  );

}




// ==========================================
// 7. CARGAR CARRITO AL INICIAR
// ==========================================


document.addEventListener(
  "DOMContentLoaded",
  () => {

    cart = JSON.parse(
      localStorage.getItem("cart_items")
    ) || [];


    updateCartUI();


  }
);

// ==========================================
// 5. APERTURA Y CIERRE DEL PANEL Y ENVÍO A WHATSAPP
// ==========================================

function toggleCart(open) {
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

  // Número telefónico configurado
  const phoneNumber = "50364269847"; 

  // Generar texto para WhatsApp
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

  // Redireccionar a la API de WhatsApp
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  window.open(whatsappUrl, '_blank');

  // Limpiar carretilla
  cart = [];
  saveCartToStorage();
  updateCartUI();
  toggleCart(false);
}

// Inicializar la carretilla y eventos al cargar el documento
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();

  if (openCartBtn) openCartBtn.addEventListener('click', () => toggleCart(true));
  if (closeCartBtn) closeCartBtn.addEventListener('click', () => toggleCart(false));
  if (cartOverlay) cartOverlay.addEventListener('click', () => toggleCart(false));
});