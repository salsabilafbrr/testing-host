// ============================================
// DATA - Moods and Foods
// ============================================

const moods = [
    {
        id: 'happy',
        label: 'Bahagia',
        emoji: '😊',
        color: 'happy'
    },
    {
        id: 'sad',
        label: 'Sedih',
        emoji: '😢',
        color: 'sad'
    },
    {
        id: 'stressed',
        label: 'Stress',
        emoji: '😤',
        color: 'stressed'
    },
    {
        id: 'energetic',
        label: 'Energik',
        emoji: '⚡',
        color: 'energetic'
    },
    {
        id: 'relaxed',
        label: 'Santai',
        emoji: '😌',
        color: 'relaxed'
    }
];

const foodByMood = {
    happy: {
        title: 'Rayakan Kebahagiaanmu! 🎉',
        subtitle: 'Makanan manis untuk menemani hari ceriamu',
        foods: [
            {
                id: 'ice-cream-1',
                name: 'Es Krim Warna-Warni',
                description: 'Es krim dengan berbagai rasa dan topping menarik',
                image: 'https://images.unsplash.com/photo-1658715474854-2d6870b62db5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMGNvbG9yZnVsfGVufDF8fHx8MTc2NTI4MDg3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Manis dan ceria untuk merayakan kebahagiaanmu!',
                price: 35000
            },
            {
                id: 'chocolate-cake-1',
                name: 'Kue Coklat',
                description: 'Kue coklat lembut dengan frosting manis',
                image: 'https://images.unsplash.com/photo-1607257882338-70f7dd2ae344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwZGVzc2VydHxlbnwxfHx8fDE3NjUyMzcxODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Coklat meningkatkan hormon kebahagiaan!',
                price: 45000
            },
            {
                id: 'sushi-platter-1',
                name: 'Sushi Platter',
                description: 'Berbagai macam sushi segar dan lezat',
                image: 'https://images.unsplash.com/photo-1663334038419-71e6f82e333f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzY1Mjc4OTk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Variasi rasa yang menyenangkan!',
                price: 85000
            }
        ]
    },
    sad: {
        title: 'Makanan yang Menenangkan 💙',
        subtitle: 'Comfort food yang bikin hati tenang',
        foods: [
            {
                id: 'chicken-soup-1',
                name: 'Sup Ayam Hangat',
                description: 'Sup ayam dengan sayuran segar yang menghangatkan',
                image: 'https://images.unsplash.com/photo-1707274860789-12ba022ff3c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwc291cCUyMHdhcm18ZW58MXx8fHwxNjUyODA4NzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Makanan hangat yang menenangkan hati',
                price: 40000
            },
            {
                id: 'comfort-bowl-1',
                name: 'Comfort Bowl',
                description: 'Bowl penuh nutrisi yang mengenyangkan',
                image: 'https://images.unsplash.com/photo-1764015939108-7963106fa73b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21mb3J0JTIwc291cCUyMGJvd2x8ZW58MXx8fHwxNzY1MjgwODczfDA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Comfort food yang menenangkan',
                price: 50000
            },
            {
                id: 'pasta-carbonara-1',
                name: 'Pasta Carbonara',
                description: 'Pasta creamy yang lembut dan mengenyangkan',
                image: 'https://images.unsplash.com/photo-1764586119076-61711e8ed25a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGNvbWZvcnR8ZW58MXx8fHwxNzY1MjgwODc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Tekstur lembut yang memberikan kenyamanan',
                price: 55000
            }
        ]
    },
    stressed: {
        title: 'Hilangkan Stress dengan Makanan Ini 💪',
        subtitle: 'Makanan yang membantu meredakan stress',
        foods: [
            {
                id: 'spicy-ramen-1',
                name: 'Ramen Pedas',
                description: 'Mie ramen dengan kuah pedas yang menggugah',
                image: 'https://images.unsplash.com/photo-1637024698421-533d83c7b883?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGljeSUyMG5vb2RsZXMlMjByYW1lbnxlbnwxfHx8fDE3NjUyODA4NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Pedas membantu melepaskan endorfin!',
                price: 48000
            },
            {
                id: 'herbal-tea-1',
                name: 'Teh Herbal',
                description: 'Teh herbal hangat yang menenangkan pikiran',
                image: 'https://images.unsplash.com/photo-1675155337816-5002bb718d73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjB0ZWElMjBjdXB8ZW58MXx8fHwxNzY1MjgwODc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Menenangkan saraf dan mengurangi stress',
                price: 25000
            },
            {
                id: 'chocolate-cake-2',
                name: 'Kue Coklat',
                description: 'Dessert coklat untuk mood booster',
                image: 'https://images.unsplash.com/photo-1607257882338-70f7dd2ae344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwZGVzc2VydHxlbnwxfHx8fDE3NjUyMzcxODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Coklat membantu mengurangi kortisol (hormon stress)',
                price: 45000
            }
        ]
    },
    energetic: {
        title: 'Jaga Energimu! ⚡',
        subtitle: 'Nutrisi terbaik untuk menjaga energi tetap tinggi',
        foods: [
            {
                id: 'fresh-salad-1',
                name: 'Salad Segar',
                description: 'Salad dengan sayuran segar dan protein',
                image: 'https://images.unsplash.com/photo-1654458804670-2f4f26ab3154?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwaGVhbHRoeXxlbnwxfHx8fDE3NjUyMjM2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Nutrisi lengkap untuk energi berkelanjutan',
                price: 42000
            },
            {
                id: 'smoothie-bowl-1',
                name: 'Smoothie Bowl',
                description: 'Bowl smoothie dengan buah dan granola',
                image: 'https://images.unsplash.com/photo-1588068403046-169c80c69938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGhpZSUyMGJvd2wlMjBmcnVpdHxlbnwxfHx8fDE3NjUyNjU5MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Vitamin dan energi natural dari buah',
                price: 38000
            },
            {
                id: 'sushi-roll-1',
                name: 'Sushi Roll',
                description: 'Protein dan karbohidrat seimbang',
                image: 'https://images.unsplash.com/photo-1663334038419-71e6f82e333f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzY1Mjc4OTk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Energi yang sehat dan seimbang',
                price: 65000
            }
        ]
    },
    relaxed: {
        title: 'Nikmati Waktu Santaimu 🌸',
        subtitle: 'Makanan ringan untuk waktu santai',
        foods: [
            {
                id: 'herbal-tea-2',
                name: 'Teh Herbal',
                description: 'Teh hangat untuk menemani waktu santai',
                image: 'https://images.unsplash.com/photo-1675155337816-5002bb718d73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjB0ZWElMjBjdXB8ZW58MXx8fHwxNzY1MjgwODc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Sempurna untuk momen relaksasi',
                price: 25000
            },
            {
                id: 'smoothie-bowl-2',
                name: 'Smoothie Bowl',
                description: 'Ringan dan menyegarkan',
                image: 'https://images.unsplash.com/photo-1588068403046-169c80c69938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGhpZSUyMGJvd2wlMjBmcnVpdHxlbnwxfHx8fDE3NjUyNjU5MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Segar tanpa membuat berat',
                price: 38000
            },
            {
                id: 'pasta-light-1',
                name: 'Pasta Light',
                description: 'Pasta dengan saus yang tidak terlalu berat',
                image: 'https://images.unsplash.com/photo-1764586119076-61711e8ed25a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGNvbWZvcnR0ZW58MXx8fHwxNzY1MjgwODc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
                reason: 'Enak tanpa membuat ngantuk',
                price: 52000
            }
        ]
    }
};

// ============================================
// STATE MANAGEMENT
// ============================================

let selectedMood = null;
let cartItems = [];
let likedItems = new Set();

// ============================================
// DOM ELEMENTS
// ============================================

const moodGrid = document.getElementById('moodGrid');
const initialMessage = document.getElementById('initialMessage');
const foodRecommendations = document.getElementById('foodRecommendations');
const recommendationsTitle = document.getElementById('recommendationsTitle');
const recommendationsSubtitle = document.getElementById('recommendationsSubtitle');
const foodGrid = document.getElementById('foodGrid');
const cartButton = document.getElementById('cartButton');
const cartBadge = document.getElementById('cartBadge');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');
const cartCount = document.getElementById('cartCount');
const cartItems_el = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');
const changeMoodBtn = document.getElementById('changeMoodBtn');

// ============================================
// INITIALIZATION
// ============================================

function init() {
    renderMoodSelector();
    setupEventListeners();
    updateCartUI();
}

// ============================================
// MOOD SELECTOR
// ============================================

function renderMoodSelector() {
    moodGrid.innerHTML = moods.map(mood => `
        <button class="mood-btn ${mood.color}" data-mood="${mood.id}">
            <div class="mood-content">
                <div class="mood-emoji">${mood.emoji}</div>
                <div class="mood-label">${mood.label}</div>
            </div>
            <div class="mood-sparkle"></div>
        </button>
    `).join('');

    // Add click event listeners
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', () => selectMood(btn.dataset.mood));
    });
}

function selectMood(moodId) {
    selectedMood = moodId;
    
    // Update UI
    document.querySelectorAll('.mood-btn').forEach(btn => {
        if (btn.dataset.mood === moodId) {
            btn.classList.add('selected');
            // Add selected badge
            if (!btn.querySelector('.mood-selected-badge')) {
                const badge = document.createElement('div');
                badge.className = 'mood-selected-badge';
                badge.innerHTML = '<i data-lucide="heart"></i>';
                btn.appendChild(badge);
                lucide.createIcons();
            }
        } else {
            btn.classList.remove('selected');
            const badge = btn.querySelector('.mood-selected-badge');
            if (badge) badge.remove();
        }
    });

    // Show recommendations
    showRecommendations(moodId);
    initialMessage.style.display = 'none';
}

// ============================================
// FOOD RECOMMENDATIONS
// ============================================

function showRecommendations(moodId) {
    const moodData = foodByMood[moodId];
    
    // Update header
    recommendationsTitle.textContent = moodData.title;
    recommendationsSubtitle.textContent = moodData.subtitle;
    
    // Render food cards
    foodGrid.innerHTML = moodData.foods.map((food, index) => `
        <div class="food-card" style="animation-delay: ${index * 100}ms">
            <div class="food-card-image">
                <img src="${food.image}" alt="${food.name}" loading="lazy">
                <button class="like-btn ${likedItems.has(food.id) ? 'liked' : ''}" data-food-id="${food.id}">
                    <i data-lucide="heart"></i>
                </button>
                <div class="price-badge">Rp ${food.price.toLocaleString()}</div>
            </div>
            <div class="food-card-content">
                <h3 class="food-card-title">${food.name}</h3>
                <p class="food-card-description">${food.description}</p>
                <div class="food-card-reason">
                    <p>💡 ${food.reason}</p>
                </div>
                <button class="add-to-cart-btn" data-food-id="${food.id}">
                    <i data-lucide="shopping-bag"></i>
                    <span>Tambah ke Keranjang</span>
                </button>
            </div>
        </div>
    `).join('');

    // Initialize Lucide icons
    lucide.createIcons();

    // Show recommendations section
    foodRecommendations.style.display = 'block';
    foodRecommendations.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Add event listeners
    setupFoodCardListeners();
}

function setupFoodCardListeners() {
    // Like buttons
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const foodId = btn.dataset.foodId;
            toggleLike(foodId, btn);
        });
    });

    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const foodId = btn.dataset.foodId;
            addToCart(foodId, btn);
        });
    });
}

function toggleLike(foodId, btn) {
    if (likedItems.has(foodId)) {
        likedItems.delete(foodId);
        btn.classList.remove('liked');
    } else {
        likedItems.add(foodId);
        btn.classList.add('liked');
    }
}

// ============================================
// CART FUNCTIONALITY
// ============================================

function addToCart(foodId, btn) {
    // Find food item
    let food = null;
    for (const mood in foodByMood) {
        const found = foodByMood[mood].foods.find(f => f.id === foodId);
        if (found) {
            food = found;
            break;
        }
    }

    if (!food) return;

    // Check if item already in cart
    const existingItem = cartItems.find(item => item.id === foodId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartItems.push({
            id: food.id,
            name: food.name,
            price: food.price,
            image: food.image,
            quantity: 1
        });
    }

    // Update UI
    updateCartUI();
    
    // Button animation
    btn.classList.add('adding');
    const originalText = btn.querySelector('span').textContent;
    btn.querySelector('span').textContent = 'Ditambahkan!';
    
    setTimeout(() => {
        btn.classList.remove('adding');
        btn.querySelector('span').textContent = originalText;
        lucide.createIcons();
    }, 600);
}

function updateQuantity(foodId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(foodId);
        return;
    }

    const item = cartItems.find(item => item.id === foodId);
    if (item) {
        item.quantity = newQuantity;
        updateCartUI();
    }
}

function removeFromCart(foodId) {
    cartItems = cartItems.filter(item => item.id !== foodId);
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update badge
    cartBadge.textContent = totalItems;
    if (totalItems === 0) {
        cartBadge.style.display = 'none';
    } else {
        cartBadge.style.display = 'flex';
    }

    // Update cart count
    cartCount.textContent = `${totalItems} item`;

    // Update cart items
    if (cartItems.length === 0) {
        cartEmpty.style.display = 'flex';
        cartFooter.style.display = 'none';
        cartItems_el.innerHTML = '';
    } else {
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';
        
        cartItems_el.innerHTML = cartItems.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">Rp ${item.price.toLocaleString()}</p>
                    <div class="cart-item-controls">
                        <button class="qty-btn qty-minus" data-food-id="${item.id}">
                            <i data-lucide="minus"></i>
                        </button>
                        <span class="cart-item-quantity">${item.quantity}</span>
                        <button class="qty-btn qty-plus" data-food-id="${item.id}">
                            <i data-lucide="plus"></i>
                        </button>
                        <button class="delete-btn" data-food-id="${item.id}">
                            <i data-lucide="trash-2"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Update totals
        cartSubtotal.textContent = `Rp ${totalPrice.toLocaleString()}`;
        cartTotal.textContent = `Rp ${totalPrice.toLocaleString()}`;

        // Initialize Lucide icons
        lucide.createIcons();

        // Add event listeners
        setupCartItemListeners();
    }
}

function setupCartItemListeners() {
    // Quantity buttons
    document.querySelectorAll('.qty-minus').forEach(btn => {
        btn.addEventListener('click', () => {
            const foodId = btn.dataset.foodId;
            const item = cartItems.find(i => i.id === foodId);
            if (item) {
                updateQuantity(foodId, item.quantity - 1);
            }
        });
    });

    document.querySelectorAll('.qty-plus').forEach(btn => {
        btn.addEventListener('click', () => {
            const foodId = btn.dataset.foodId;
            const item = cartItems.find(i => i.id === foodId);
            if (item) {
                updateQuantity(foodId, item.quantity + 1);
            }
        });
    });

    // Delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const foodId = btn.dataset.foodId;
            removeFromCart(foodId);
        });
    });
}

function openCart() {
    cartOverlay.classList.add('active');
    cartSidebar.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartOverlay.classList.remove('active');
    cartSidebar.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Cart button
    cartButton.addEventListener('click', openCart);
    
    // Cart close
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Change mood button
    changeMoodBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Close cart on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cartSidebar.classList.contains('active')) {
            closeCart();
        }
    });
}

// ============================================
// START APPLICATION
// ============================================

document.addEventListener('DOMContentLoaded', init);
