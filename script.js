// script.js

// Variables
const catalogue = document.getElementById('catalogue');
const panier = document.getElementById('panier');
const products = [
  { id: 1, name: 'Canapé', image: 'canapé.png', price: 100000 },
  { id: 2, name: 'Table', image: 'https://images.pexels.com/photos/29003507/pexels-photo-29003507.jpeg', price: 150000 },
  { id: 3, name: 'Lit', image: 'lit.png', price: 100000 }
];
let cart = [];

// Fonction pour afficher les produits dans le catalogue
function displayProducts() {
  const productTemplate = products.map(product => `
    <div class="product">
      <img src="${product.image}" alt="${product.name}">
      <h2>${product.name}</h2>
      <p>Prix: ${product.price}FCFA</p>
      <div class="cart-buttons">
        <button data-product-id="${product.id}" onclick="addToCart(this)">Ajouter au panier</button>
      </div>
    </div>
  `).join('');

  document.getElementById('products').innerHTML = productTemplate;
}

// Fonction pour ajouter un produit au panier
function addToCart(button) {
  const productId = button.dataset.productId;

  const product = products.find(product => product.id === parseInt(productId));

  if (product) {
    cart.push(product);
    displayCart();
    alert(`Le produit ${product.name} a été ajouté au panier.`);
  } else {
    alert('Le produit sélectionné n\'existe pas.');
  }
}

// Fonction pour afficher le contenu du panier
function displayCart() {
  const cartTemplate = cart.map(product => `
    <li>
      
      <div>
        <h2>${product.name}</h2>
        <p>Prix: ${product.price}FCFA</p>
        <button data-product-id="${product.id}" onclick="removeFromCart(event)">Supprimer</button>
      </div>
    </li>
  `).join('');

  document.getElementById('cart').innerHTML = cartTemplate;

  const total = cart.reduce((total, product) => total + product.price, 0);
  document.getElementById('total').textContent = `Total: $${total}`;
}

// Fonction pour supprimer un produit du panier
function removeFromCart(event) {
  const productId = event.target.dataset.productId;

  const index = cart.findIndex(product => product.id === parseInt(productId));

  if (index !== -1) {
    cart.splice(index, 1);
    displayCart();
  }
}

// Fonction
// Fonction pour afficher le panier
function showCart() {
  panier.style.display = 'block';
}

// Fonction pour cacher le panier
function hideCart() {
  panier.style.display = 'none';
}

// Écouteurs d'événements
displayProducts();

document.getElementById('catalogue').addEventListener('click', event => {
  if (event.target && event.target.matches('button[data-product-id]')) {
    addToCart(event);
  }
});

document.getElementById('panier').addEventListener('click', event => {
  if (event.target && event.target.matches('button[data-product-id]')) {
    removeFromCart(event);
  }
});

document.getElementById('showCart').addEventListener('click', showCart);
document.getElementById('hideCart').addEventListener('click', hideCart);