// Utility functions
function initMobileMenu() {
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  if (!menuToggle || !mobileMenu) return;

  menuToggle.addEventListener("click", function () {
      mobileMenu.classList.toggle("active");
      // Toggle menu icon
      const icon = this.querySelector("i");
      if (mobileMenu.classList.contains("active")) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-times");
      } else {
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
      }
  });
}

function initLanguageSelector() {
  const languageBtn = document.getElementById("languageBtn");
  const languageDropdown = document.querySelector(".language-dropdown");
  const languageOptions = document.querySelectorAll(".language-dropdown a");
  if (!languageBtn || !languageDropdown) return;

  languageBtn.addEventListener("click", () => {
      languageDropdown.classList.toggle("active");
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (event) => {
      if (!event.target.closest(".language-selector")) {
          languageDropdown.classList.remove("active");
      }
  });

  // Set active language
  languageOptions.forEach((option) => {
      option.addEventListener("click", function (event) {
          event.preventDefault();
          const lang = this.getAttribute("data-lang");

          // Remove active class from all options
          languageOptions.forEach((opt) => opt.classList.remove("active"));

          // Add active class to selected option
          this.classList.add("active");

          // In a real app, this would switch the language
          console.log(`Language changed to: ${lang}`);

          // Close dropdown
          languageDropdown.classList.remove("active");
      });
  });
}

function updateUIBasedOnLoginState() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userName = localStorage.getItem("userName");
  const userSubscription = localStorage.getItem("userSubscription");

  const authButtons = document.querySelector(".auth-buttons");
  const mobileAuthLinks = document.querySelector(".auth-links");

  if (isLoggedIn && authButtons) {
      // Update desktop auth buttons
      authButtons.innerHTML = `
          <div class="user-menu">
              <button class="user-menu-toggle">
                  <i class="fas fa-user-circle"></i>
                  <span>${userName || "User"}</span>
                  <i class="fas fa-chevron-down"></i>
              </button>
              <div class="user-dropdown">
                  <a href="dashboard.html">Dashboard</a>
                  <a href="profile.html">Profile</a>
                  ${userSubscription ? `<a href="subscription.html">Your ${userSubscription} Plan</a>` : '<a href="subscription.html">Subscription Plans</a>'}
                  <a href="#" id="logoutBtn">Logout</a>
              </div>
          </div>
          <a href="cart.html" class="cart-icon">
              <i class="fas fa-shopping-cart"></i>
              <span class="cart-badge">0</span>
          </a>
      `;

      // Add event listener to logout button
      const logoutBtn = document.getElementById("logoutBtn");
      if (logoutBtn) {
          logoutBtn.addEventListener("click", (e) => {
              e.preventDefault();
              logout();
          });
      }

      // Add event listener to user menu toggle
      const userMenuToggle = document.querySelector(".user-menu-toggle");
      const userDropdown = document.querySelector(".user-dropdown");
      if (userMenuToggle && userDropdown) {
          userMenuToggle.addEventListener("click", () => {
              userDropdown.classList.toggle("active");
          });

          // Close dropdown when clicking outside
          document.addEventListener("click", (event) => {
              if (!event.target.closest(".user-menu")) {
                  userDropdown.classList.remove("active");
              }
          });
      }
  } else if (authButtons) {
      // Add cart icon for non-logged in users
      authButtons.innerHTML += `
          <a href="cart.html" class="cart-icon">
              <i class="fas fa-shopping-cart"></i>
              <span class="cart-badge">0</span>
          </a>
      `;
  }

  if (isLoggedIn && mobileAuthLinks) {
      // Update mobile auth links
      mobileAuthLinks.innerHTML = `
          <a href="dashboard.html" class="btn btn-outline">Dashboard</a>
          <a href="#" id="mobileLogoutBtn" class="btn btn-primary">Logout</a>
          <a href="cart.html" class="btn btn-outline">
              <i class="fas fa-shopping-cart"></i>
              <span class="cart-badge">0</span>
          </a>
      `;

      // Add event listener to mobile logout button
      const mobileLogoutBtn = document.getElementById("mobileLogoutBtn");
      if (mobileLogoutBtn) {
          mobileLogoutBtn.addEventListener("click", (e) => {
              e.preventDefault();
              logout();
          });
      }
  } else if (mobileAuthLinks) {
      // Add cart icon for non-logged in mobile users
      mobileAuthLinks.innerHTML += `
          <a href="cart.html" class="btn btn-outline">
              <i class="fas fa-shopping-cart"></i>
              <span class="cart-badge">0</span>
          </a>
      `;
  }

  // Update cart badge after login state changes
  if (window.cartManager) {
      window.cartManager.updateCartBadge();
  }
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userName");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userSubscription");

  // Redirect to home page
  window.location.href = "index.html";
}

// Cart Management Class
class CartManager {
  constructor() {
      this.cart = [];
      this.loadCart();
      this.initializeUI();
  }

  // Load cart from localStorage with error handling
  loadCart() {
      try {
          const savedCart = localStorage.getItem('cart');
          this.cart = savedCart ? JSON.parse(savedCart) : [];
          
          // Validate cart structure
          if (!Array.isArray(this.cart)) {
              console.error('Invalid cart structure detected');
              this.cart = [];
          }
      } catch (error) {
          console.error('Error loading cart:', error);
          this.cart = [];
      }
  }

  // Save cart to localStorage
  saveCart() {
      try {
          localStorage.setItem('cart', JSON.stringify(this.cart));
          return true;
      } catch (error) {
          console.error('Error saving cart:', error);
          return false;
      }
  }

  // Initialize UI components
  initializeUI() {
      // Initialize mobile menu
      initMobileMenu();

      // Initialize language selector
      initLanguageSelector();

      // Initialize cart
      this.initCart();

      // Update UI based on login state
      updateUIBasedOnLoginState();
  }

  // Initialize Cart
  initCart() {
      const cartContainer = document.getElementById("cartContainer");
      const emptyCart = document.getElementById("emptyCart");
      const orderSuccessModal = document.getElementById("orderSuccessModal");

      if (!cartContainer || !emptyCart) return;

      // Check if cart is empty
      if (this.cart.length === 0) {
          cartContainer.style.display = "none";
          emptyCart.style.display = "block";
          return;
      }

      // Display cart items
      cartContainer.style.display = "block";
      emptyCart.style.display = "none";

      // Render cart items
      this.renderCartItems();

      // Initialize order success modal
      if (orderSuccessModal) {
          const closeBtn = orderSuccessModal.querySelector(".close-btn");
          if (closeBtn) {
              closeBtn.addEventListener("click", () => {
                  orderSuccessModal.classList.remove("active");
              });
          }

          // Close modal when clicking outside
          orderSuccessModal.addEventListener("click", (event) => {
              if (event.target === orderSuccessModal) {
                  orderSuccessModal.classList.remove("active");
              }
          });
      }
  }

  // Add item to cart
  addToCart(item) {
      try {
          if (!item || !item.id) {
              throw new Error('Invalid item data');
          }

          const existingItem = this.cart.find(cartItem => cartItem.id === item.id);

          if (existingItem) {
              existingItem.quantity = Math.min(10, existingItem.quantity + (item.quantity || 1));
          } else {
              this.cart.push({
                  ...item,
                  quantity: Math.min(10, item.quantity || 1)
              });
          }

          this.saveCart();
          this.updateUI();
          
          // Show success message
          this.showNotification('Item added to cart successfully!');
          return true;
      } catch (error) {
          console.error('Error adding item to cart:', error);
          this.showNotification('Failed to add item to cart', 'error');
          return false;
      }
  }

  // Show notification
  showNotification(message, type = 'success') {
      const notification = document.createElement('div');
      notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg ${
          type === 'success' ? 'bg-green-500' : 'bg-red-500'
      } text-white z-50`;
      notification.textContent = message;
      
      document.body.appendChild(notification);
      
      setTimeout(() => {
          notification.remove();
      }, 3000);
  }

  // Update cart badge
  updateCartBadge() {
      const cartBadges = document.querySelectorAll(".cart-badge");
      if (cartBadges.length === 0) return;

      const totalItems = this.cart.reduce((total, item) => total + item.quantity, 0);

      cartBadges.forEach((badge) => {
          badge.textContent = totalItems;
          badge.style.display = totalItems > 0 ? "flex" : "none";
      });
  }

  // Update UI
  updateUI() {
      this.updateCartBadge();
      this.renderCartItems();
  }

  // Render cart items
  renderCartItems() {
      const cartContainer = document.getElementById("cartContainer");
      if (!cartContainer) return;

      cartContainer.innerHTML = "";

      // Create cart header
      const header = document.createElement("div");
      header.className = "grid grid-cols-5 gap-4 pb-4 border-b border-gray-200 mb-4 text-sm font-medium text-gray-600";
      header.innerHTML = `
          <div class="col-span-2">Product</div>
          <div>Price</div>
          <div>Quantity</div>
          <div>Total</div>
      `;
      cartContainer.appendChild(header);

      // Render items
      this.cart.forEach((item) => {
          const itemElement = document.createElement("div");
          itemElement.className = "grid grid-cols-5 gap-4 py-4 border-b border-gray-200 items-center";
          itemElement.innerHTML = `
              <div class="col-span-2 flex items-center gap-4">
                  <img src="${item.image || 'https://via.placeholder.com/100'}" alt="${item.name}" 
                       class="w-20 h-20 object-cover rounded-lg">
                  <div>
                      <h3 class="font-medium text-gray-900">${item.name}</h3>
                      <p class="text-sm text-gray-500">Rental Equipment</p>
                  </div>
              </div>
              <div class="text-gray-900">₹${item.cost || item.price}/week</div>
              <div>
                  <div class="flex items-center border rounded-lg w-32">
                      <button class="qty-btn decrement px-3 py-1 text-gray-600 hover:text-gray-900" data-id="${item.id}">
                          <i class="fas fa-minus"></i>
                      </button>
                      <input type="number" class="qty-input w-full text-center border-x px-2 py-1" 
                             value="${item.quantity}" min="1" max="10" data-id="${item.id}">
                      <button class="qty-btn increment px-3 py-1 text-gray-600 hover:text-gray-900" data-id="${item.id}">
                          <i class="fas fa-plus"></i>
                      </button>
                  </div>
              </div>
              <div class="flex items-center gap-4">
                  <span class="text-gray-900">₹${((item.cost || item.price) * item.quantity).toFixed(2)}</span>
                  <button class="remove-item text-red-500 hover:text-red-700" data-id="${item.id}">
                      <i class="fas fa-trash-alt"></i>
                  </button>
              </div>
          `;
          cartContainer.appendChild(itemElement);
      });

      // Add cart summary
      const totals = this.calculateTotals();
      const summary = document.createElement("div");
      summary.className = "mt-8 bg-gray-50 rounded-lg p-6";
      summary.innerHTML = `
          <h3 class="text-lg font-medium text-gray-900 mb-4">Order Summary</h3>
          <div class="space-y-2">
              <div class="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹${totals.subtotal}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                  <span>Tax (18%)</span>
                  <span>₹${totals.tax}</span>
              </div>
              <div class="flex justify-between text-lg font-medium text-gray-900 pt-2 border-t">
                  <span>Total</span>
                  <span>₹${totals.total}</span>
              </div>
          </div>
          <div class="mt-6 flex gap-4">
              <a href="equipment.html" 
                 class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-center text-gray-700 hover:bg-gray-50">
                  Continue Shopping
              </a>
              <button id="checkoutBtn" 
                      class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Proceed to Checkout
              </button>
          </div>
      `;
      cartContainer.appendChild(summary);

      // Add event listeners
      this.addEventListeners();
  }

  // Calculate totals
  calculateTotals() {
      const subtotal = this.cart.reduce((total, item) => {
          const price = parseFloat(item.cost || item.price) || 0;
          return total + (price * item.quantity);
      }, 0);

      const tax = subtotal * 0.18; // 18% tax
      const total = subtotal + tax;

      return {
          subtotal: subtotal.toFixed(2),
          tax: tax.toFixed(2),
          total: total.toFixed(2)
      };
  }

  // Add event listeners
  addEventListeners() {
      // Quantity buttons
      document.querySelectorAll('.qty-btn').forEach(btn => {
          btn.addEventListener('click', (e) => this.handleQuantityChange(e));
      });

      // Quantity inputs
      document.querySelectorAll('.qty-input').forEach(input => {
          input.addEventListener('change', (e) => this.handleQuantityInputChange(e));
      });

      // Remove buttons
      document.querySelectorAll('.remove-item').forEach(btn => {
          btn.addEventListener('click', (e) => this.handleRemoveItem(e));
      });

      // Checkout button
      const checkoutBtn = document.getElementById('checkoutBtn');
      if (checkoutBtn) {
          checkoutBtn.addEventListener('click', () => this.handleCheckout());
      }
  }

  // Handle quantity change
  handleQuantityChange(event) {
      const button = event.currentTarget;
      const id = Number.parseInt(button.getAttribute("data-id"));
      const isDecrement = button.classList.contains("decrement");

      const itemIndex = this.cart.findIndex((item) => item.id === id);
      if (itemIndex === -1) return;

      if (isDecrement) {
          if (this.cart[itemIndex].quantity > 1) {
              this.cart[itemIndex].quantity--;
          }
      } else {
          if (this.cart[itemIndex].quantity < 10) {
              this.cart[itemIndex].quantity++;
          }
      }

      this.saveCart();
      this.updateUI();
  }

  // Handle quantity input change
  handleQuantityInputChange(event) {
      const input = event.currentTarget;
      const id = Number.parseInt(input.getAttribute("data-id"));
      let quantity = Number.parseInt(input.value);

      // Validate quantity
      if (isNaN(quantity) || quantity < 1) {
          quantity = 1;
      } else if (quantity > 10) {
          quantity = 10;
      }

      const itemIndex = this.cart.findIndex((item) => item.id === id);
      if (itemIndex === -1) return;

      this.cart[itemIndex].quantity = quantity;
      this.saveCart();
      this.updateUI();
  }

  // Handle remove item
  handleRemoveItem(event) {
      const button = event.currentTarget;
      const id = Number.parseInt(button.getAttribute("data-id"));

      this.cart = this.cart.filter((item) => item.id !== id);
      this.saveCart();
      
      if (this.cart.length === 0) {
          const cartContainer = document.getElementById("cartContainer");
          const emptyCart = document.getElementById("emptyCart");

          if (cartContainer && emptyCart) {
              cartContainer.style.display = "none";
              emptyCart.style.display = "block";
          }
      } else {
          this.renderCartItems();
      }

      this.updateCartBadge();
      this.showNotification('Item removed from cart');
  }

  // Handle checkout
  handleCheckout() {
      // Check if user is logged in
      if (localStorage.getItem("isLoggedIn") !== "true") {
          window.location.href = "login.html?redirect=cart.html";
          return;
      }

      const totals = this.calculateTotals();
      this.showCheckoutModal(totals);
  }

  // Show checkout modal
  showCheckoutModal(totals) {
      const modal = document.createElement("div");
      modal.className = "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50";
      modal.innerHTML = `
          <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
              <div class="flex justify-between items-center mb-6">
                  <h3 class="text-xl font-bold">Checkout</h3>
                  <button class="text-gray-400 hover:text-gray-600" id="closeCheckoutModal">
                      <i class="fas fa-times"></i>
                  </button>
              </div>
              <form id="checkoutForm" class="space-y-4">
                  <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                      <input type="text" class="w-full px-3 py-2 border rounded-lg" placeholder="1234 5678 9012 3456" required>
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                      <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                          <input type="text" class="w-full px-3 py-2 border rounded-lg" placeholder="MM/YY" required>
                      </div>
                      <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                          <input type="text" class="w-full px-3 py-2 border rounded-lg" placeholder="123" required>
                      </div>
                  </div>
                  <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                      <textarea class="w-full px-3 py-2 border rounded-lg" rows="3" required></textarea>
                  </div>
                  <div class="bg-gray-50 rounded-lg p-4 space-y-2">
                      <div class="flex justify-between text-sm">
                          <span>Subtotal:</span>
                          <span>₹${totals.subtotal}</span>
                      </div>
                      <div class="flex justify-between text-sm">
                          <span>Tax (18%):</span>
                          <span>₹${totals.tax}</span>
                      </div>
                      <div class="flex justify-between font-medium pt-2 border-t">
                          <span>Total:</span>
                          <span>₹${totals.total}</span>
                      </div>
                  </div>
                  <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                      Complete Order
                  </button>
              </form>
          </div>
      `;

      document.body.appendChild(modal);

      // Close modal handler
      const closeModal = () => modal.remove();

      // Close button click
      document.getElementById('closeCheckoutModal').addEventListener('click', closeModal);

      // Click outside modal
      modal.addEventListener('click', (e) => {
          if (e.target === modal) closeModal();
      });

      // Form submission
      document.getElementById('checkoutForm').addEventListener('submit', (e) => {
          e.preventDefault();
          
          // Generate order reference
          const referenceId = 'ORD' + Date.now().toString().slice(-8);
          
          // Show success modal
          const successModal = document.getElementById('orderSuccessModal');
          const confirmTotal = document.getElementById('confirmTotal');
          const referenceIdElement = document.getElementById('referenceId');
          
          if (successModal && confirmTotal && referenceIdElement) {
              confirmTotal.textContent = totals.total;
              referenceIdElement.textContent = referenceId;
              successModal.classList.remove('hidden');
              successModal.classList.add('flex');
              
              // Clear cart
              this.cart = [];
              this.saveCart();
              this.updateUI();
              
              // Show success message
              this.showNotification('Order placed successfully!');
          }
          
          closeModal();
      });
  }
}

// Initialize cart manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.cartManager = new CartManager();
});

  function redirect(){
    
  }