// Product data
const products = [
    { id: 1, name: 'Croissants', description: 'Buttery, flaky perfection', price: 3.50, icon: '🥐' },
    { id: 2, name: 'Sourdough Bread', description: 'Traditional artisan loaf', price: 6.00, icon: '🍞' },
    { id: 3, name: 'Cupcakes', description: 'Variety of flavors daily', price: 4.00, icon: '🧁' },
    { id: 4, name: 'Baguettes', description: 'Crispy crust, soft inside', price: 4.50, icon: '🥖' },
    { id: 5, name: 'Custom Cakes', description: 'Made to order for any occasion', price: 35.00, icon: '🍰' },
    { id: 6, name: 'Fruit Pies', description: 'Seasonal fresh fruit pies', price: 18.00, icon: '🥧' }
];

// Shopping cart
let cart = JSON.parse(localStorage.getItem('bakeryCart')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    addOrderButtons();
    updateCartDisplay();
    setupContactForm();
});

// Add order buttons to products
function addOrderButtons() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        const product = products[index];
        const button = document.createElement('button');
        button.className = 'order-btn';
        button.textContent = 'Add to Cart';
        button.onclick = () => addToCart(product);
        card.appendChild(button);
    });
}

// Add to cart
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('bakeryCart', JSON.stringify(cart));
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`);
}

// Update cart display
function updateCartDisplay() {
    let cartSection = document.getElementById('cart-section');
    
    if (!cartSection) {
        cartSection = document.createElement('div');
        cartSection.id = 'cart-section';
        cartSection.className = 'cart-section';
        document.querySelector('.products').appendChild(cartSection);
    }
    
    if (cart.length === 0) {
        cartSection.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let cartHTML = '<h3>Your Cart</h3><div class="cart-items">';
    
    cart.forEach(item => {
        cartHTML += `
            <div class="cart-item">
                <span>${item.icon} ${item.name}</span>
                <div class="cart-item-controls">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    <span class="item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                    <button onclick="removeFromCart(${item.id})" class="remove-btn">✕</button>
                </div>
            </div>
        `;
    });
    
    cartHTML += `
        </div>
        <div class="cart-total">
            <strong>Total: $${total.toFixed(2)}</strong>
        </div>
        <div class="cart-actions">
            <button onclick="checkout()" class="checkout-btn">Checkout</button>
            <button onclick="clearCart()" class="clear-btn">Clear Cart</button>
        </div>
    `;
    
    cartSection.innerHTML = cartHTML;
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('bakeryCart', JSON.stringify(cart));
            updateCartDisplay();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('bakeryCart', JSON.stringify(cart));
    updateCartDisplay();
}

// Clear cart
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        localStorage.removeItem('bakeryCart');
        updateCartDisplay();
        showNotification('Cart cleared');
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderDetails = cart.map(item => `${item.name} x${item.quantity}`).join(', ');
    
    const order = {
        id: Date.now(),
        items: [...cart],
        total: total,
        date: new Date().toLocaleString()
    };
    
    // Save order
    const orders = JSON.parse(localStorage.getItem('bakeryOrders')) || [];
    orders.push(order);
    localStorage.setItem('bakeryOrders', JSON.stringify(orders));
    
    alert(`Order placed successfully!\n\nOrder #${order.id}\nItems: ${orderDetails}\nTotal: $${total.toFixed(2)}\n\nThank you for your order!`);
    
    clearCart();
}

// Setup contact form
function setupContactForm() {
    const contactSection = document.querySelector('.contact');
    
    const formHTML = `
        <div class="contact-form-container">
            <h3>Send us a message</h3>
            <form id="contact-form" class="contact-form">
                <input type="text" id="contact-name" placeholder="Your Name" required>
                <input type="email" id="contact-email" placeholder="Your Email" required>
                <textarea id="contact-message" placeholder="Your Message" rows="4" required></textarea>
                <button type="submit" class="submit-btn">Send Message</button>
            </form>
        </div>
    `;
    
    contactSection.insertAdjacentHTML('beforeend', formHTML);
    
    document.getElementById('contact-form').addEventListener('submit', handleContactSubmit);
}

// Handle contact form
function handleContactSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;
    
    const contact = {
        id: Date.now(),
        name,
        email,
        message,
        date: new Date().toLocaleString()
    };
    
    const messages = JSON.parse(localStorage.getItem('bakeryMessages')) || [];
    messages.push(contact);
    localStorage.setItem('bakeryMessages', JSON.stringify(messages));
    
    showNotification('Message sent successfully!');
    e.target.reset();
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
