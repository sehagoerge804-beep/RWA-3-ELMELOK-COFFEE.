let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function to save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Function to update cart display (for cart.html)
function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalP = document.getElementById('cart-total');
    
    if (!cartItemsDiv || !cartTotalP) return; // Only on cart.html
    
    cartItemsDiv.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Your basket is empty.</p>';
        cartTotalP.innerHTML = '';
        return;
    }
    
    let total = 0;
    cart.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');
        itemDiv.innerHTML = `
            <p>${item.name} - ${item.quantity} - ${item.price}</p>
            <button onclick="removeFromCart(${index})">Remove</button>
        `;
        cartItemsDiv.appendChild(itemDiv);
        total += parseFloat(item.price.replace('$', ''));
    });
    
    cartTotalP.innerHTML = `<p>Total: $${total.toFixed(2)}</p>`;
}

// Function to remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartDisplay();
}

// Function to add to cart
function addToCart(name, quantity, price, type) {
    if (type === 'coffee' && !quantity) {
        alert('Please select a quantity for the coffee.');
        return;
    }
    if (type === 'drink' && !quantity) {
        alert('Please select a size for the drink.');
        return;
    }
    
    const item = {
        name: name,
        quantity: quantity,
        price: price
    };
    
    cart.push(item);
    saveCart();
    alert(`${name} (${quantity}) added to cart!`);
}

// Event listeners for menu.html
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.menu-grid')) {
        // Coffee add to cart
        const coffeeButtons = document.querySelectorAll('.order-btn[data-type="coffee"]');
        coffeeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const select = this.previousElementSibling; // quantity-select
                const quantity = select.value;
                const name = select.dataset.item;
                if (quantity) {
                    const [qty, price] = quantity.split('-');
                    addToCart(name, qty, price, 'coffee');
                    select.value = ''; // Reset select
                }
            });
        });
        
        // Drinks add to cart
        const drinkButtons = document.querySelectorAll('.order-btn[data-type="drink"]');
        drinkButtons.forEach(button => {
            button.addEventListener('click', function() {
                const select = this.previousElementSibling; // size-select
                const sizeValue = select.value;
                const name = select.dataset.item;
                if (sizeValue) {
                    const [size, price] = sizeValue.split('-');
                    addToCart(name, size, price, 'drink');
                    select.value = ''; // Reset select
                }
            });
        });
    }
    
    // Event listeners for cart.html
    if (document.getElementById('place-order-btn')) {
        const placeOrderBtn = document.getElementById('place-order-btn');
        const instructionsTextarea = document.getElementById('instructions');
        
        placeOrderBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your basket is empty.');
                return;
            }
            
            let message = 'Hello! Here is my order:\n';
            cart.forEach(item => {
                message += `- ${item.name}: ${item.quantity} - ${item.price}\n`;
            });
            
            const total = cart.reduce((sum, item) => sum + parseFloat(item.price.replace('جنيه', '')), 0);
            message += `Total: $${total.toFixed(2)}\n`;
            
            const specialInstructions = instructionsTextarea.value.trim();
            if (specialInstructions) {
                message += `Special instructions: ${specialInstructions}\n`;
            }
            
            const encodedMessage = encodeURIComponent(message);
            const whatsappURL = `https://wa.me/201226717236?text=${encodedMessage}`;
            window.open(whatsappURL, '_blank');
            
            // Clear cart after order
            cart = [];
            saveCart();
            updateCartDisplay();
            instructionsTextarea.value = '';
            alert('Order sent to WhatsApp! Cart cleared.');
        });
        
        // Load cart on page load
        updateCartDisplay();
    }
});
