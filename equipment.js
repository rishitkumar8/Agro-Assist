document.addEventListener("DOMContentLoaded", () => {
  // Initialize mobile menu
  initMobileMenu()

  // Initialize language selector
  initLanguageSelector()

  // Initialize equipment filters
  initEquipmentFilters()

  // Initialize equipment sorting
  initEquipmentSorting()

  // Initialize equipment search
  initEquipmentSearch()

  // Initialize add to cart functionality
  initAddToCart()

  // Update UI based on login state
  updateUIBasedOnLoginState()

  // Equipment data
  const equipment = [
    {
      id: 1,
      name: "Tractor",
      cost: 5000,
      image: "tractor.jpg",
      category: "Heavy Machinery",
      description: "Modern tractor with advanced features for efficient farming operations.",
    },
    {
      id: 2,
      name: "Plow",
      cost: 1000,
      image: "plougher.jpg",
      category: "Attachments",
      description: "Heavy-duty plow for soil preparation and field cultivation.",
    },
    {
      id: 3,
      name: "Harvester",
      cost: 7000,
      image: "harvestor.jpg",
      category: "Heavy Machinery",
      description: "Efficient harvester for grain crops with minimal grain loss.",
    },
    {
      id: 4,
      name: "Seeder",
      cost: 2000,
      image: "seeder.jpg",
      category: "Planting",
      description: "Precision seeder for accurate seed placement and spacing.",
    },
    {
      id: 5,
      name: "Irrigation System",
      cost: 4000,
      image: "irrigation.jpg",
      category: "Water Management",
      description: "Modern drip irrigation system for water-efficient crop watering.",
    },
    {
      id: 6,
      name: "Cultivator",
      cost: 3000,
      image: "cultivator.jpg",
      category: "Soil Preparation",
      description: "Versatile cultivator for weed control and soil aeration.",
    },
    {
      id: 7,
      name: "Sprayer",
      cost: 1500,
      image: "sprayer.jpg",
      category: "Crop Care",
      description: "High-pressure sprayer for efficient application of pesticides and fertilizers.",
    },
    {
      id: 8,
      name: "Drone for Farming",
      cost: 10000,
      image: "drone.jpg",
      category: "Technology",
      description: "Advanced drone with multispectral imaging for crop monitoring and analysis.",
    },
    {
      id: 9,
      name: "Rotavator",
      cost: 2500,
      image: "rotavator.jpg",
      category: "Soil Preparation",
      description: "Powerful rotavator for breaking up and mixing soil before planting.",
    },
    {
      id: 10,
      name: "Thresher",
      cost: 4500,
      image: "thresher.jpg",
      category: "Post-Harvest",
      description: "Efficient thresher for separating grains from stalks and husks.",
    },
    {
      id: 11,
      name: "Water Pump",
      cost: 3000,
      image: "pump.jpg",
      category: "Water Management",
      description: "High-capacity water pump for irrigation and drainage needs.",
    },
    {
      id: 12,
      name: "Seasonal Workers",
      cost: 1750,
      image: "labor.jpg",
      category: "Labor",
      description: "Skilled agricultural workers available for seasonal farming operations.",
    },
  ]

  // Get DOM elements
  const equipmentGrid = document.getElementById("equipmentGrid")
  const searchInput = document.getElementById("searchEquipment")
  const categoryFilter = document.getElementById("categoryFilter")
  const emptyState = document.getElementById("emptyState")
  const clearFiltersBtn = document.getElementById("clearFilters")
  const cartBadge = document.getElementById("cartBadge")
  const addToCartModal = document.getElementById("addToCartModal")
  const closeModalBtn = addToCartModal.querySelector(".close-btn")
  const continueShoppingBtn = document.getElementById("continueShopping")

  // Initialize cart
  let cart = []

  // Load cart from localStorage if available
  if (localStorage.getItem("cart")) {
    try {
      cart = JSON.parse(localStorage.getItem("cart"))
      updateCartBadge()
    } catch (error) {
      console.error("Error loading cart from localStorage:", error)
      cart = []
    }
  }

  // Render all equipment on page load
  renderEquipment(equipment)

  // Search and filter functionality
  searchInput.addEventListener("input", filterEquipment)
  categoryFilter.addEventListener("change", filterEquipment)

  // Clear filters
  clearFiltersBtn.addEventListener("click", () => {
    searchInput.value = ""
    categoryFilter.value = "all"
    filterEquipment()
  })

  // Close modal
  closeModalBtn.addEventListener("click", () => {
    addToCartModal.classList.remove("active")
  })

  continueShoppingBtn.addEventListener("click", () => {
    addToCartModal.classList.remove("active")
  })

  // Close modal when clicking outside
  addToCartModal.addEventListener("click", (event) => {
    if (event.target === addToCartModal) {
      addToCartModal.classList.remove("active")
    }
  })

  // Function to render equipment cards
  function renderEquipment(items) {
    equipmentGrid.innerHTML = ""

    if (items.length === 0) {
      emptyState.style.display = "block"
      return
    }

    emptyState.style.display = "none"

    items.forEach((item) => {
      const card = document.createElement("div")
      card.className = "equipment-card"
      card.setAttribute("data-category", item.category)
      card.innerHTML = `
        <div class="card-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="card-content">
          <div class="card-header">
            <h3>${item.name}</h3>
            <div class="category-badge">${item.category}</div>
          </div>
          <div class="card-price">₹${item.cost}/week</div>
          <div class="card-description">${item.description}</div>
        </div>
        <div class="card-footer">
          <div class="quantity-selector">
            <label for="qty-${item.id}">Quantity:</label>
            <div class="quantity-input">
              <button class="qty-btn decrement" data-id="${item.id}">-</button>
              <input type="number" id="qty-${item.id}" class="qty-input" value="1" min="1" max="10">
              <button class="qty-btn increment" data-id="${item.id}">+</button>
            </div>
          </div>
          <button class="btn btn-primary btn-block add-to-cart" data-id="${item.id}">Add to Cart</button>
        </div>
      `

      equipmentGrid.appendChild(card)
    })

    // Add event listeners to quantity buttons
    document.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", handleQuantityChange)
    })

    // Add event listeners to add to cart buttons
    document.querySelectorAll(".add-to-cart").forEach((btn) => {
      btn.addEventListener("click", addToCart)
    })
  }

  // Function to filter equipment
  function filterEquipment() {
    const searchTerm = searchInput.value.toLowerCase()
    const categoryValue = categoryFilter.value

    const filteredEquipment = equipment.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm) || item.description.toLowerCase().includes(searchTerm)

      const matchesCategory = categoryValue === "all" || item.category === categoryValue

      return matchesSearch && matchesCategory
    })

    renderEquipment(filteredEquipment)
  }

  // Function to handle quantity changes
  function handleQuantityChange(event) {
    const button = event.currentTarget
    const id = button.getAttribute("data-id")
    const input = document.getElementById(`qty-${id}`)
    let value = Number.parseInt(input.value, 10)

    if (button.classList.contains("decrement")) {
      // Decrement value, but don't go below 1
      value = Math.max(1, value - 1)
    } else {
      // Increment value, but don't go above 10
      value = Math.min(10, value + 1)
    }

    input.value = value
  }

  // Function to add items to cart
  function addToCart(event) {
    const button = event.currentTarget
    const id = Number.parseInt(button.getAttribute("data-id"), 10)
    const quantity = Number.parseInt(document.getElementById(`qty-${id}`).value, 10)

    const item = equipment.find((item) => item.id === id)

    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex((cartItem) => cartItem.id === id)

    if (existingItemIndex !== -1) {
      // Update quantity if item already exists
      cart[existingItemIndex].quantity += quantity
    } else {
      // Add new item to cart
      cart.push({
        id: item.id,
        name: item.name,
        cost: item.cost,
        image: item.image,
        quantity: quantity,
      })
    }

    // Save cart to localStorage
    localStorage.setItem("cart", JSON.stringify(cart))

    // Update cart badge
    updateCartBadge()

    // Show added to cart modal
    showAddedToCartModal(item, quantity)
  }

  // Function to update cart badge
  function updateCartBadge() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0)
    const cartBadges = document.querySelectorAll(".cart-badge")
    cartBadges.forEach((cartBadge) => {
      cartBadge.textContent = totalItems

      if (totalItems > 0) {
        cartBadge.style.display = "flex"
      } else {
        cartBadge.style.display = "none"
      }
    })
  }

  // Function to show added to cart modal
  function showAddedToCartModal(item, quantity) {
    document.getElementById("addedItemImage").src = item.image
    document.getElementById("addedItemName").textContent = item.name
    document.getElementById("addedItemPrice").textContent = item.cost
    document.getElementById("addedItemQuantity").textContent = quantity

    addToCartModal.classList.add("active")
  }

  // Apply smooth entry animation to equipment cards
  function applySmoothEntry() {
    const cards = document.querySelectorAll(".equipment-card")

    cards.forEach((card, index) => {
      card.style.opacity = "0"
      card.style.transform = "translateY(20px)"

      setTimeout(() => {
        card.style.transition = "opacity 0.5s ease, transform 0.5s ease"
        card.style.opacity = "1"
        card.style.transform = "translateY(0)"
      }, 100 * index)
    })
  }

  // Call on initial load
  setTimeout(applySmoothEntry, 100)
})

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
      <a href="cart.html" class="cart-icon">
        <i class="fas fa-shopping-cart"></i>
        <span class="cart-badge">0</span>
      </a>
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
  } else if (authButtons) {
    // Add cart icon for non-logged in users
    authButtons.innerHTML += `
      <a href="cart.html" class="cart-icon">
        <i class="fas fa-shopping-cart"></i>
        <span class="cart-badge">0</span>
      </a>
    `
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
    `

    // Add event listener to mobile logout button
    const mobileLogoutBtn = document.getElementById("mobileLogoutBtn")
    if (mobileLogoutBtn) {
      mobileLogoutBtn.addEventListener("click", (e) => {
        e.preventDefault()
        logout()
      })
    }
  } else if (mobileAuthLinks) {
    // Add cart icon for non-logged in mobile users
    mobileAuthLinks.innerHTML += `
      <a href="cart.html" class="btn btn-outline">
        <i class="fas fa-shopping-cart"></i>
        <span class="cart-badge">0</span>
      </a>
    `
  }

  // Update cart badge
  updateCartBadge()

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

// Equipment Filters
function initEquipmentFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn")
  const equipmentCards = document.querySelectorAll(".equipment-card")

  if (filterButtons.length === 0 || equipmentCards.length === 0) return

  // Add click event to filter buttons
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"))

      // Add active class to clicked button
      button.classList.add("active")

      // Get filter value
      const filter = button.getAttribute("data-filter")

      // Filter equipment cards
      equipmentCards.forEach((card) => {
        if (filter === "all") {
          card.style.display = "block"
        } else {
          const category = card.getAttribute("data-category")
          if (category === filter) {
            card.style.display = "block"
          } else {
            card.style.display = "none"
          }
        }
      })
    })
  })
}

// Equipment Sorting
function initEquipmentSorting() {
  const sortSelect = document.getElementById("sortSelect")
  const equipmentGrid = document.querySelector(".equipment-grid")

  if (!sortSelect || !equipmentGrid) return

  sortSelect.addEventListener("change", () => {
    const sortValue = sortSelect.value
    const equipmentCards = Array.from(document.querySelectorAll(".equipment-card"))

    // Sort equipment cards
    equipmentCards.sort((a, b) => {
      const priceA = Number.parseFloat(a.querySelector(".card-price").textContent.replace(/[^\d.]/g, ""))
      const priceB = Number.parseFloat(b.querySelector(".card-price").textContent.replace(/[^\d.]/g, ""))

      if (sortValue === "price-low-high") {
        return priceA - priceB
      } else if (sortValue === "price-high-low") {
        return priceB - priceA
      } else if (sortValue === "name-a-z") {
        const nameA = a.querySelector("h3").textContent
        const nameB = b.querySelector("h3").textContent
        return nameA.localeCompare(nameB)
      } else if (sortValue === "name-z-a") {
        const nameA = a.querySelector("h3").textContent
        const nameB = b.querySelector("h3").textContent
        return nameB.localeCompare(nameA)
      }
      return 0
    })

    // Re-append sorted cards to grid
    equipmentCards.forEach((card) => {
      equipmentGrid.appendChild(card)
    })
  })
}

// Equipment Search
function initEquipmentSearch() {
  const searchInput = document.getElementById("searchInput")
  const equipmentCards = document.querySelectorAll(".equipment-card")

  if (!searchInput || equipmentCards.length === 0) return

  searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase().trim()

    equipmentCards.forEach((card) => {
      const title = card.querySelector("h3").textContent.toLowerCase()
      const description = card.querySelector(".card-description").textContent.toLowerCase()

      if (title.includes(searchValue) || description.includes(searchValue)) {
        card.style.display = "block"
      } else {
        card.style.display = "none"
      }
    })
  })
}

// Initialize Add to Cart
function initAddToCart() {
  const addToCartButtons = document.querySelectorAll(".add-to-cart")

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", handleAddToCart)
  })

  // Update cart badge
  updateCartBadge()
}

// Handle adding item to cart
function handleAddToCart(event) {
  const button = event.currentTarget
  const itemId = Number.parseInt(button.getAttribute("data-id"))
  const itemCard = button.closest(".equipment-card")

  if (!itemCard) return

  const itemName = itemCard.querySelector("h3").textContent
  const itemPrice = Number.parseFloat(itemCard.querySelector(".card-price").textContent.replace(/[^\d.]/g, ""))
  const itemImage = itemCard.querySelector("img").src
  const quantityInput = itemCard.querySelector(".qty-input")
  const quantity = quantityInput ? Number.parseInt(quantityInput.value) : 1

  addItemToCart({
    id: itemId,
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
