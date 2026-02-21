// Wait for the DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize parallax effect
  initParallax()

  // Initialize 3D tilt cards
  initTiltCards()

  // Initialize mobile menu
  initMobileMenu()

  // Initialize language selector
  initLanguageSelector()

  // Initialize chatbot modal
  initChatbotModal()

  // Update UI based on login state
  updateUIBasedOnLoginState()

  // Add entry animation
  animateEntry()

  // Initialize cart functionality
  initCart()
})

// Entry Animation
function animateEntry() {
  const elements = document.querySelectorAll(".features-grid > *, .assistance-card, .plan-card, .section-header")

  // Create a new IntersectionObserver
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Add animation class when element is in viewport
          entry.target.classList.add("fade-in")
          // Stop observing after animation is applied
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 },
  )

  // Observe each element
  elements.forEach((element) => {
    observer.observe(element)
    // Add base class for animation
    element.classList.add("animate")
  })
}

// Parallax Effect
function initParallax() {
  const parallaxLayers = document.querySelectorAll(".parallax-layer")
  if (parallaxLayers.length === 0) return

  window.addEventListener("scroll", () => {
    const scrollPosition = window.pageYOffset

    parallaxLayers.forEach((layer) => {
      const speed = layer.getAttribute("data-speed")
      layer.style.transform = `translateY(${scrollPosition * speed}px)`
    })
  })
}

// 3D Tilt Card Effect
function initTiltCards() {
  const cards = document.querySelectorAll(".tilt-card")

  cards.forEach((card) => {
    card.addEventListener("mousemove", handleTilt)
    card.addEventListener("mouseleave", resetTilt)
  })

  function handleTilt(event) {
    const cardRect = this.getBoundingClientRect()
    const cardContent = this.querySelector(".card-content")
    if (!cardContent) return

    // Calculate mouse position relative to card
    const centerX = cardRect.width / 2
    const centerY = cardRect.height / 2
    const mouseX = event.clientX - cardRect.left
    const mouseY = event.clientY - cardRect.top

    // Calculate rotation angles
    const rotateY = ((mouseX - centerX) / centerX) * 10 // Max 10 degrees
    const rotateX = ((centerY - mouseY) / centerY) * 10 // Max 10 degrees

    // Apply transformation
    cardContent.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`
  }

  function resetTilt() {
    const cardContent = this.querySelector(".card-content")
    if (!cardContent) return
    cardContent.style.transform = "rotateX(0) rotateY(0) translateZ(0)"
  }
}

// Mobile Menu
function initMobileMenu() {
  const menuToggle = document.querySelector(".mobile-menu-toggle")
  const mobileMenu = document.querySelector(".mobile-menu")
  if (!menuToggle || !mobileMenu) return

  menuToggle.addEventListener("click", function () {
    mobileMenu.classList.toggle("active")
    // Toggle menu icon
    const icon = this.querySelector("i")
    if (mobileMenu.classList.contains("active")) {
      icon.classList.remove("fa-bars")
      icon.classList.add("fa-times")
    } else {
      icon.classList.remove("fa-times")
      icon.classList.add("fa-bars")
    }
  })
}

// Language Selector
function initLanguageSelector() {
  const languageBtn = document.getElementById("languageBtn")
  const languageDropdown = document.querySelector(".language-dropdown")
  const languageOptions = document.querySelectorAll(".language-dropdown a")
  if (!languageBtn || !languageDropdown) return

  languageBtn.addEventListener("click", () => {
    languageDropdown.classList.toggle("active")
  })

  // Close dropdown when clicking outside
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".language-selector")) {
      languageDropdown.classList.remove("active")
    }
  })

  // Set active language
  languageOptions.forEach((option) => {
    option.addEventListener("click", function (event) {
      event.preventDefault()
      const lang = this.getAttribute("data-lang")

      // Remove active class from all options
      languageOptions.forEach((opt) => opt.classList.remove("active"))

      // Add active class to selected option
      this.classList.add("active")

      // In a real app, this would switch the language
      console.log(`Language changed to: ${lang}`)

      // Close dropdown
      languageDropdown.classList.remove("active")
    })
  })
}

// Chatbot Modal
function initChatbotModal() {
  const chatbotBtn = document.getElementById("chatbotBtn")
  if (!chatbotBtn) return

  const chatbotModal = document.getElementById("chatbotModal")
  const closeBtn = chatbotModal.querySelector(".close-btn")
  const sendBtn = document.getElementById("sendMessage")
  const userInput = document.getElementById("userMessage")
  const chatMessages = document.getElementById("chatMessages")

  // Sample responses for the chatbot
  const botResponses = {
    crop: "Based on your region, wheat, rice, and maize are suitable crops for the current season. Would you like more specific recommendations based on your soil type?",
    pest: "For common pests in your area, we recommend integrated pest management techniques. Could you share more details or perhaps an image of the pest you're dealing with?",
    subsidy:
      "There are several government subsidies available for farmers in your region. You can apply for the Agricultural Development Scheme through our loan assistance page.",
    loan: "We offer various loan options with competitive interest rates. The current interest rate for equipment loans is 8.75%. Would you like to use our loan calculator?",
    weather:
      "The weather forecast predicts moderate rainfall in the coming week. This is favorable for rice cultivation. Make sure your fields have proper drainage.",
    default:
      "I'm processing your question. Our team will get back to you with more information soon. Is there anything specific you'd like to know?",
  }

  // Open modal
  chatbotBtn.addEventListener("click", () => {
    chatbotModal.classList.add("active")
  })

  // Close modal
  closeBtn.addEventListener("click", () => {
    chatbotModal.classList.remove("active")
  })

  // Close modal when clicking outside
  chatbotModal.addEventListener("click", (event) => {
    if (event.target === chatbotModal) {
      chatbotModal.classList.remove("active")
    }
  })

  // Send message
  if (sendBtn && userInput) {
    sendBtn.addEventListener("click", sendMessage)
    userInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        sendMessage()
      }
    })
  }

  function sendMessage() {
    const message = userInput.value.trim()
    if (message === "") return

    // Add user message to chat
    addMessage("user", message)

    // Clear input
    userInput.value = ""

    // Simulate bot response after a delay
    setTimeout(() => {
      // Simple keyword matching for responses
      let response = botResponses.default

      for (const [keyword, reply] of Object.entries(botResponses)) {
        if (message.toLowerCase().includes(keyword)) {
          response = reply
          break
        }
      }

      addMessage("bot", response)
    }, 1000)
  }

  function addMessage(type, content) {
    const messageDiv = document.createElement("div")
    messageDiv.classList.add("message", type)

    const messageContent = document.createElement("div")
    messageContent.classList.add("message-content")
    messageContent.textContent = content

    messageDiv.appendChild(messageContent)
    chatMessages.appendChild(messageDiv)

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight
  }
}

// Update UI based on login state
function updateUIBasedOnLoginState() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true"
  const userName = localStorage.getItem("userName")
  const userSubscription = localStorage.getItem("userSubscription")

  const authButtons = document.querySelector(".auth-buttons")
  const mobileAuthLinks = document.querySelector(".auth-links")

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
    `

    // Add event listener to logout button
    const logoutBtn = document.getElementById("logoutBtn")
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault()
        logout()
      })
    }

    // Add event listener to user menu toggle
    const userMenuToggle = document.querySelector(".user-menu-toggle")
    const userDropdown = document.querySelector(".user-dropdown")
    if (userMenuToggle && userDropdown) {
      userMenuToggle.addEventListener("click", () => {
        userDropdown.classList.toggle("active")
      })

      // Close dropdown when clicking outside
      document.addEventListener("click", (event) => {
        if (!event.target.closest(".user-menu")) {
          userDropdown.classList.remove("active")
        }
      })
    }
  }

  if (isLoggedIn && mobileAuthLinks) {
    // Update mobile auth links
    mobileAuthLinks.innerHTML = `
      <a href="dashboard.html" class="btn btn-outline">Dashboard</a>
      <a href="#" id="mobileLogoutBtn" class="btn btn-primary">Logout</a>
    `

    // Add event listener to mobile logout button
    const mobileLogoutBtn = document.getElementById("mobileLogoutBtn")
    if (mobileLogoutBtn) {
      mobileLogoutBtn.addEventListener("click", (e) => {
        e.preventDefault()
        logout()
      })
    }
  }

  // Update subscription-based content visibility
  updateContentBasedOnSubscription(userSubscription)
}

// Update content based on subscription level
function updateContentBasedOnSubscription(subscription) {
  const restrictedElements = document.querySelectorAll("[data-subscription-required]")

  restrictedElements.forEach((element) => {
    const requiredLevel = element.getAttribute("data-subscription-required")

    // If no subscription, hide premium content
    if (!subscription) {
      if (requiredLevel !== "free") {
        element.classList.add("subscription-locked")

        // Add lock overlay if not already present
        if (!element.querySelector(".lock-overlay")) {
          const lockOverlay = document.createElement("div")
          lockOverlay.className = "lock-overlay"
          lockOverlay.innerHTML = `
            <div class="lock-content">
              <i class="fas fa-lock"></i>
              <p>Subscribe to ${requiredLevel} plan to access</p>
              <a href="subscription.html" class="btn btn-primary btn-sm">View Plans</a>
            </div>
          `
          element.appendChild(lockOverlay)
        }
      }
      return
    }

    // Check if user's subscription level is sufficient
    const hasAccess = checkSubscriptionAccess(subscription, requiredLevel)

    if (hasAccess) {
      element.classList.remove("subscription-locked")
      const lockOverlay = element.querySelector(".lock-overlay")
      if (lockOverlay) {
        lockOverlay.remove()
      }
    } else {
      element.classList.add("subscription-locked")

      // Add lock overlay if not already present
      if (!element.querySelector(".lock-overlay")) {
        const lockOverlay = document.createElement("div")
        lockOverlay.className = "lock-overlay"
        lockOverlay.innerHTML = `
          <div class="lock-content">
            <i class="fas fa-lock"></i>
            <p>Upgrade to ${requiredLevel} plan to access</p>
            <a href="subscription.html" class="btn btn-primary btn-sm">Upgrade</a>
          </div>
        `
        element.appendChild(lockOverlay)
      }
    }
  })
}

// Check if user's subscription level is sufficient
function checkSubscriptionAccess(userSubscription, requiredLevel) {
  if (requiredLevel === "free") return true

  const levels = ["basic", "gold", "premium"]
  const userLevel = levels.indexOf(userSubscription.toLowerCase())
  const requiredLevelIndex = levels.indexOf(requiredLevel.toLowerCase())

  return userLevel >= requiredLevelIndex && userLevel !== -1 && requiredLevelIndex !== -1
}

// Logout function
function logout() {
  localStorage.removeItem("isLoggedIn")
  localStorage.removeItem("userName")
  localStorage.removeItem("userEmail")
  localStorage.removeItem("userSubscription")

  // Redirect to home page
  window.location.href = "index.html"
}

// Initialize cart functionality
function initCart() {
  updateCartBadge()

  // Add event listeners to "Add to Cart" buttons if on equipment page
  const addToCartButtons = document.querySelectorAll(".add-to-cart")
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", handleAddToCart)
  })
}

// Handle adding item to cart
function handleAddToCart(event) {
  const button = event.currentTarget
  const itemId = button.getAttribute("data-id")
  const itemCard = button.closest(".equipment-card")

  if (!itemCard) return

  const itemName = itemCard.querySelector("h3").textContent
  const itemPrice = Number.parseFloat(itemCard.querySelector(".card-price").textContent.replace(/[^\d.]/g, ""))
  const itemImage = itemCard.querySelector("img").src
  const quantityInput = itemCard.querySelector(".qty-input")
  const quantity = quantityInput ? Number.parseInt(quantityInput.value) : 1

  addItemToCart({
    id: Number.parseInt(itemId),
    name: itemName,
    price: itemPrice,
    image: itemImage,
    quantity: quantity,
  })

  // Show confirmation
  showAddedToCartConfirmation(itemName, quantity)

  // Update cart badge
  updateCartBadge()
}

// Add item to cart
function addItemToCart(item) {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]")

  // Check if item already exists in cart
  const existingItemIndex = cart.findIndex((cartItem) => cartItem.id === item.id)

  if (existingItemIndex !== -1) {
    // Update quantity if item exists
    cart[existingItemIndex].quantity += item.quantity
  } else {
    // Add new item
    cart.push(item)
  }

  // Save updated cart
  localStorage.setItem("cart", JSON.stringify(cart))
}

// Update cart badge count
function updateCartBadge() {
  const cartBadges = document.querySelectorAll(".cart-badge")
  if (cartBadges.length === 0) return

  const cart = JSON.parse(localStorage.getItem("cart") || "[]")
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0)

  cartBadges.forEach((badge) => {
    badge.textContent = totalItems

    if (totalItems > 0) {
      badge.style.display = "flex"
    } else {
      badge.style.display = "none"
    }
  })
}

// Show added to cart confirmation
function showAddedToCartConfirmation(itemName, quantity) {
  // Create or get toast container
  let toastContainer = document.querySelector(".toast-container")

  if (!toastContainer) {
    toastContainer = document.createElement("div")
    toastContainer.className = "toast-container"
    document.body.appendChild(toastContainer)
  }

  // Create toast
  const toast = document.createElement("div")
  toast.className = "toast"
  toast.innerHTML = `
    <div class="toast-content">
      <i class="fas fa-check-circle"></i>
      <div class="toast-message">
        <strong>${quantity}x ${itemName}</strong> added to cart
      </div>
    </div>
    <a href="cart.html" class="toast-action">View Cart</a>
  `

  // Add toast to container
  toastContainer.appendChild(toast)

  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.add("toast-hide")
    setTimeout(() => {
      toast.remove()
    }, 300)
  }, 3000)
}

// Dynamic Weather Data (simulated)
function updateWeatherData() {
  // In a real app, this would fetch data from a weather API
  const weatherDays = document.querySelectorAll(".weather-day")
  if (weatherDays.length === 0) return

  const weatherConditions = ["Sunny", "Partly Cloudy", "Cloudy", "Rainy", "Stormy"]
  const weatherIcons = ["fa-sun", "fa-cloud-sun", "fa-cloud", "fa-cloud-rain", "fa-cloud-bolt"]

  weatherDays.forEach((day, index) => {
    // Randomly select weather condition
    const randomIndex = Math.floor(Math.random() * weatherConditions.length)
    const condition = weatherConditions[randomIndex]
    const icon = weatherIcons[randomIndex]

    // Generate random temperature between 15°C and 35°C
    const temp = Math.floor(Math.random() * 20) + 15

    // Generate random humidity between 40% and 90%
    const humidity = Math.floor(Math.random() * 50) + 40

    // Update weather data
    const dayIcon = day.querySelector(".weather-icon i")
    const dayCondition = day.querySelector(".condition")
    const dayTemp = day.querySelector(".temp")
    const dayHumidity = day.querySelector(".humidity")

    if (dayIcon) {
      // Remove all icon classes and add the new one
      dayIcon.className = ""
      dayIcon.classList.add("fas", icon)
    }

    if (dayCondition) dayCondition.textContent = condition
    if (dayTemp) dayTemp.textContent = `${temp}°C`
    if (dayHumidity) dayHumidity.textContent = `Humidity: ${humidity}%`
  })
}

// Update weather data every 30 seconds
setInterval(updateWeatherData, 30000)

// Add fade-in animation CSS
const style = document.createElement("style")
style.textContent = `
  .animate {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  
  .fade-in {
    opacity: 1;
    transform: translateY(0);
  }
  
  .subscription-locked {
    position: relative;
    overflow: hidden;
  }
  
  .lock-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
  }
  
  .lock-content {
    text-align: center;
    color: white;
    padding: 1rem;
  }
  
  .lock-content i {
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }
  
  .toast-container {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 1000;
  }
  
  .toast {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: white;
    border-left: 4px solid var(--primary-color);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    border-radius: 4px;
    padding: 12px 20px;
    margin-top: 10px;
    animation: slideIn 0.3s ease;
    min-width: 300px;
  }
  
  .toast-content {
    display: flex;
    align-items: center;
  }
  
  .toast-content i {
    color: var(--primary-color);
    font-size: 1.2rem;
    margin-right: 12px;
  }
  
  .toast-action {
    color: var(--primary-color);
    font-weight: 500;
    white-space: nowrap;
  }
  
  .toast-hide {
    animation: slideOut 0.3s ease forwards;
  }
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  .user-menu {
    position: relative;
  }
  
  .user-menu-toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    background: none;
    border: none;
    cursor: pointer;
    font-family: "Poppins", sans-serif;
    font-size: 1rem;
    color: var(--text-color);
  }
  
  .user-dropdown {
    position: absolute;
    top: 100%;
    right: 0;
    background-color: white;
    border-radius: var(--border-radius);
    box-shadow: var(--box-shadow);
    min-width: 200px;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transform: translateY(10px);
    transition: all 0.3s ease;
  }
  
  .user-dropdown.active {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
  
  .user-dropdown a {
    display: block;
    padding: 10px 15px;
    color: var(--text-color);
    transition: background-color 0.3s ease;
  }
  
  .user-dropdown a:hover {
    background-color: var(--primary-light);
    color: var(--primary-color);
  }
`
document.head.appendChild(style)
