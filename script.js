
        // Cart functionality
        let cart = [];
        let cartCount = 0;

        // Initialize cart with some items for demo
        function initializeCart() {
            cart = [
                {
                    id: 1,
                    name: "Premium Wireless Headphones",
                    price: 199.99,
                    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    quantity: 1
                }
            ];
            cartCount = cart.reduce((total, item) => total + item.quantity, 0);
            updateCartUI();
        }

        // Update cart UI
        function updateCartUI() {
            const cartCountElement = document.querySelector('.cart-count');
            const cartItemsElement = document.getElementById('cart-items');
            const cartSubtotalElement = document.getElementById('cart-subtotal');
            const cartShippingElement = document.getElementById('cart-shipping');
            const cartTaxElement = document.getElementById('cart-tax');
            const cartTotalElement = document.getElementById('cart-total');

            // Update cart count
            cartCountElement.textContent = cartCount;

            // Update cart items
            cartItemsElement.innerHTML = '';
            
            if (cart.length === 0) {
                cartItemsElement.innerHTML = `
                    <div class="cart-empty">
                        <i class="fas fa-shopping-cart"></i>
                        <h3>Your cart is empty</h3>
                        <p>Add some products to your cart</p>
                    </div>
                `;
            } else {
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-details">
                            <h3 class="cart-item-name">${item.name}</h3>
                            <div class="cart-item-price">₹${item.price.toFixed(2)}</div>
                        </div>
                        <div class="cart-item-actions">
                            <div class="quantity-controls">
                                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                                <span class="quantity">${item.quantity}</span>
                                <button class="quantity-btn increase" data-id="${item.id}">+</button>
                            </div>
                            <button class="remove-item" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                    cartItemsElement.appendChild(cartItem);
                });

                // Add event listeners to quantity buttons
                document.querySelectorAll('.quantity-btn.decrease').forEach(button => {
                    button.addEventListener('click', function() {
                        const id = parseInt(this.getAttribute('data-id'));
                        decreaseQuantity(id);
                    });
                });

                document.querySelectorAll('.quantity-btn.increase').forEach(button => {
                    button.addEventListener('click', function() {
                        const id = parseInt(this.getAttribute('data-id'));
                        increaseQuantity(id);
                    });
                });

                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', function() {
                        const id = parseInt(this.getAttribute('data-id'));
                        removeFromCart(id);
                    });
                });
            }

            // Calculate totals
            const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            const shipping = subtotal > 0 ? 5.99 : 0;
            const tax = subtotal * 0.08; // 8% tax
            const total = subtotal + shipping + tax;

            // Update totals
            cartSubtotalElement.textContent = `₹${subtotal.toFixed(2)}`;
            cartShippingElement.textContent = shipping > 0 ? `₹${shipping.toFixed(2)}` : 'FREE';
            cartTaxElement.textContent = `₹${tax.toFixed(2)}`;
            cartTotalElement.textContent = `₹${total.toFixed(2)}`;
        }

        // Add to cart
        function addToCart(product) {
            const existingItem = cart.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                });
            }
            
            cartCount++;
            updateCartUI();
            
            // Show success animation
            const button = event.target.closest('.add-to-cart');
            button.style.transform = 'scale(1.3)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 300);
        }

        // Increase quantity
        function increaseQuantity(id) {
            const item = cart.find(item => item.id === id);
            if (item) {
                item.quantity++;
                cartCount++;
                updateCartUI();
            }
        }

        // Decrease quantity
        function decreaseQuantity(id) {
            const item = cart.find(item => item.id === id);
            if (item && item.quantity > 1) {
                item.quantity--;
                cartCount--;
                updateCartUI();
            } else if (item && item.quantity === 1) {
                removeFromCart(id);
            }
        }

        // Remove from cart
        function removeFromCart(id) {
            const item = cart.find(item => item.id === id);
            if (item) {
                cartCount -= item.quantity;
                cart = cart.filter(item => item.id !== id);
                updateCartUI();
            }
        }

        // Profile functionality
        let isEditing = false;

        function toggleEditProfile() {
            isEditing = !isEditing;
            const inputs = document.querySelectorAll('#first-name, #last-name, #email, #phone, #address');
            const formActions = document.getElementById('form-actions');
            const editButton = document.getElementById('edit-profile-btn');
            
            if (isEditing) {
                inputs.forEach(input => {
                    input.disabled = false;
                    input.style.backgroundColor = '#F9FAFB';
                });
                formActions.style.display = 'flex';
                editButton.innerHTML = '<i class="fas fa-times"></i> Cancel Editing';
                editButton.style.background = '#6B7280';
            } else {
                inputs.forEach(input => {
                    input.disabled = true;
                    input.style.backgroundColor = '';
                });
                formActions.style.display = 'none';
                editButton.innerHTML = '<i class="fas fa-edit"></i> Edit Profile';
                editButton.style.background = '';
            }
        }

        function saveProfile() {
            // In a real app, you would send this data to a server
            alert('Profile updated successfully!');
            toggleEditProfile();
        }

        // Mobile menu functionality
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
        const mobileNav = document.getElementById('mobile-nav');
        const mobileMenuClose = document.getElementById('mobile-menu-close');
        const mobileSearchToggle = document.getElementById('mobile-search-toggle');
        const mobileSearch = document.getElementById('mobile-search');
        const desktopSearch = document.getElementById('desktop-search');

        mobileMenu.addEventListener('click', function() {
            mobileMenuOverlay.classList.add('active');
            mobileNav.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        mobileMenuClose.addEventListener('click', closeMobileMenu);
        mobileMenuOverlay.addEventListener('click', closeMobileMenu);

        function closeMobileMenu() {
            mobileMenuOverlay.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Mobile search functionality
        mobileSearchToggle.addEventListener('click', function() {
            mobileSearch.classList.toggle('active');
            closeMobileMenu();
            
            if (mobileSearch.classList.contains('active')) {
                setTimeout(() => {
                    mobileSearch.querySelector('.search-input').focus();
                }, 300);
            }
        });

        desktopSearch.addEventListener('click', function() {
            mobileSearch.classList.toggle('active');
            
            if (mobileSearch.classList.contains('active')) {
                setTimeout(() => {
                    mobileSearch.querySelector('.search-input').focus();
                }, 300);
            }
        });

        // Cart modal functionality
        const cartIcon = document.getElementById('cart-icon');
        const cartModal = document.getElementById('cart-modal');
        const cartClose = document.getElementById('cart-close');

        cartIcon.addEventListener('click', function() {
            cartModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        cartClose.addEventListener('click', function() {
            cartModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });

        cartModal.addEventListener('click', function(e) {
            if (e.target === cartModal) {
                cartModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // Profile modal functionality
        const userIcon = document.getElementById('user-icon');
        const profileModal = document.getElementById('profile-modal');
        const profileClose = document.getElementById('profile-close');
        const editProfileBtn = document.getElementById('edit-profile-btn');
        const saveProfileBtn = document.getElementById('save-profile');
        const cancelEditBtn = document.getElementById('cancel-edit');

        userIcon.addEventListener('click', function() {
            profileModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        profileClose.addEventListener('click', function() {
            profileModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });

        profileModal.addEventListener('click', function(e) {
            if (e.target === profileModal) {
                profileModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        editProfileBtn.addEventListener('click', toggleEditProfile);
        saveProfileBtn.addEventListener('click', saveProfile);
        cancelEditBtn.addEventListener('click', toggleEditProfile);

        // Add to cart buttons
        document.addEventListener('DOMContentLoaded', function() {
            initializeCart();
            
            // Animate elements on scroll
            const animateOnScroll = function() {
                const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
                
                elements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementVisible = 150;
                    
                    if (elementTop < window.innerHeight - elementVisible) {
                        element.classList.add('visible');
                    }
                });
            };
            
            // Run on load and scroll
            window.addEventListener('scroll', animateOnScroll);
            animateOnScroll();
            
            // Add to cart functionality
            const addToCartButtons = document.querySelectorAll('.add-to-cart');
            
            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const product = {
                        id: parseInt(this.getAttribute('data-id')),
                        name: this.getAttribute('data-name'),
                        price: parseFloat(this.getAttribute('data-price')),
                        image: this.getAttribute('data-image')
                    };
                    
                    addToCart(product);
                });
            });
            
            // Navbar scroll effect
            window.addEventListener('scroll', function() {
                const nav = document.querySelector('nav');
                if (window.scrollY > 50) {
                    nav.style.padding = '0.5rem 0';
                    nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
                } else {
                    nav.style.padding = '1rem 0';
                    nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
                }
            });
            
            // Price filter update
            const priceFilter = document.getElementById('price-filter');
            const priceValue = document.getElementById('price-value');
            
            priceFilter.addEventListener('input', function() {
                priceValue.textContent = '$' + this.value;
            });
            
            // Product filtering functionality
            const categoryFilter = document.getElementById('category-filter');
            const sortFilter = document.getElementById('sort-filter');
            const searchFilter = document.getElementById('search-filter');
            const productCards = document.querySelectorAll('.product-card');
            
            function filterProducts() {
                const categoryValue = categoryFilter.value;
                const searchValue = searchFilter.value.toLowerCase();
                
                productCards.forEach(card => {
                    const productCategory = card.querySelector('.product-category').textContent.toLowerCase();
                    const productName = card.querySelector('.product-name').textContent.toLowerCase();
                    const productDescription = card.querySelector('.product-description').textContent.toLowerCase();
                    
                    const categoryMatch = categoryValue === 'all' || productCategory === categoryValue;
                    const searchMatch = productName.includes(searchValue) || productDescription.includes(searchValue) || productCategory.includes(searchValue);
                    
                    if (categoryMatch && searchMatch) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            }
            
            categoryFilter.addEventListener('change', filterProducts);
            searchFilter.addEventListener('input', filterProducts);
            
            // Reset filters
            const resetButton = document.querySelector('.filter-reset');
            resetButton.addEventListener('click', function() {
                categoryFilter.value = 'all';
                priceFilter.value = 1000;
                priceValue.textContent = '$1000';
                sortFilter.value = 'featured';
                searchFilter.value = '';
                filterProducts();
            });
        });