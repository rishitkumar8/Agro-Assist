document.addEventListener("DOMContentLoaded", () => {
  // Initialize mobile menu
  initMobileMenu()

  // Initialize language selector
  initLanguageSelector()

  // Initialize weather forecast
  initWeatherForecast()

  // Update UI based on login state
  updateUIBasedOnLoginState()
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
  const premiumFeatures = document.querySelectorAll(".premium-feature")
  const currentLocationBtn = document.getElementById("currentLocationBtn")
  const cropRecommendations = document.querySelector(".crop-recommendations")

  // Update UI elements based on subscription
  restrictedElements.forEach((element) => {
    const requiredLevel = element.getAttribute("data-subscription-required")
    const hasAccess = checkSubscriptionAccess(subscription, requiredLevel)

    if (hasAccess) {
      element.classList.remove("subscription-locked")
      const lockOverlay = element.querySelector(".lock-overlay")
      if (lockOverlay) lockOverlay.remove()
    } else {
      element.classList.add("subscription-locked")
      if (!element.querySelector(".lock-overlay")) {
        const lockOverlay = document.createElement("div")
        lockOverlay.className = "lock-overlay"
        lockOverlay.innerHTML = `
          <div class="lock-content">
            <i class="fas fa-lock"></i>
            <p>${subscription ? 'Upgrade' : 'Subscribe'} to ${requiredLevel === 'basic' ? 'Basic' : requiredLevel === 'gold' ? 'Gold' : 'Platinum'} plan</p>
            <a href="subscription.html" class="btn btn-primary btn-sm">${subscription ? 'Upgrade' : 'View Plans'}</a>
          </div>
        `
        element.appendChild(lockOverlay)
      }
    }
  })

  // Toggle premium features
  premiumFeatures.forEach(feature => {
    const requiredLevel = feature.getAttribute("data-subscription-level") || "basic"
    const hasAccess = checkSubscriptionAccess(subscription, requiredLevel)
    feature.style.display = hasAccess ? "block" : "none"
  })

  // Enable/disable current location button based on subscription
  if (currentLocationBtn) {
    currentLocationBtn.disabled = !subscription
    currentLocationBtn.title = subscription ? "Get current location" : "Subscribe to enable location services"
  }

  // Show/hide crop recommendations based on subscription
  if (cropRecommendations) {
    const hasAccess = checkSubscriptionAccess(subscription, "basic")
    cropRecommendations.style.display = hasAccess ? "block" : "none"
    
    if (!hasAccess && !cropRecommendations.querySelector(".lock-overlay")) {
      const lockOverlay = document.createElement("div")
      lockOverlay.className = "lock-overlay"
      lockOverlay.innerHTML = `
        <div class="lock-content">
          <i class="fas fa-lock"></i>
          <p>Basic subscription required for crop recommendations</p>
          <a href="subscription.html" class="btn btn-primary btn-sm">View Plans</a>
        </div>
      `
      cropRecommendations.appendChild(lockOverlay)
    }
  }
}

// Check if user's subscription level is sufficient
function checkSubscriptionAccess(userSubscription, requiredLevel) {
  if (!userSubscription || !requiredLevel) return false
  if (requiredLevel === "free") return true

  const levels = ["basic", "gold", "platinum"]
  const userLevelIndex = levels.indexOf(userSubscription.toLowerCase())
  const requiredLevelIndex = levels.indexOf(requiredLevel.toLowerCase())

  return userLevelIndex >= requiredLevelIndex && userLevelIndex !== -1 && requiredLevelIndex !== -1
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

// Initialize Weather Forecast
function initWeatherForecast() {
  const locationSearch = document.getElementById("locationSearch")
  const locationDropdown = document.getElementById("locationDropdown")
  const currentLocationBtn = document.getElementById("currentLocationBtn")
  const forecastContainer = document.querySelector(".forecast-container")

  if (!locationSearch || !forecastContainer) return

  // Sample locations for dropdown
  const locations = [
    "Mumbai, Maharashtra",
    "Delhi, Delhi",
    "Bangalore, Karnataka",
    "Hyderabad, Telangana",
    "Chennai, Tamil Nadu",
    "Kolkata, West Bengal",
    "Pune, Maharashtra",
    "Ahmedabad, Gujarat",
    "Jaipur, Rajasthan",
    "Lucknow, Uttar Pradesh",
    "Kanpur, Uttar Pradesh",
    "Nagpur, Maharashtra",
    "Indore, Madhya Pradesh",
    "Thane, Maharashtra",
    "Bhopal, Madhya Pradesh",
    "Visakhapatnam, Andhra Pradesh",
    "Patna, Bihar",
    "Vadodara, Gujarat",
    "Ghaziabad, Uttar Pradesh",
    "Ludhiana, Punjab",
  ]

  // Populate dropdown with locations
  locations.forEach((location) => {
    const option = document.createElement("div")
    option.className = "location-option"
    option.textContent = location
    option.addEventListener("click", () => {
      locationSearch.value = location
      locationDropdown.style.display = "none"
      updateWeatherForecast(location)
    })
    locationDropdown.appendChild(option)
  })

  // Show dropdown when focusing on search input
  locationSearch.addEventListener("focus", () => {
    locationDropdown.style.display = "block"
  })

  // Filter dropdown options when typing
  locationSearch.addEventListener("input", () => {
    const searchValue = locationSearch.value.toLowerCase()
    const options = locationDropdown.querySelectorAll(".location-option")

    let hasVisibleOptions = false

    options.forEach((option) => {
      if (option.textContent.toLowerCase().includes(searchValue)) {
        option.style.display = "block"
        hasVisibleOptions = true
      } else {
        option.style.display = "none"
      }
    })

    locationDropdown.style.display = hasVisibleOptions ? "block" : "none"
  })

  // Hide dropdown when clicking outside
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".location-search-container")) {
      locationDropdown.style.display = "none"
    }
  })

  // Get current location
  if (currentLocationBtn) {
    currentLocationBtn.addEventListener("click", () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            // In a real app, this would use reverse geocoding to get the location name
            // For demo purposes, we'll just use a random location
            const randomLocation = locations[Math.floor(Math.random() * locations.length)]
            locationSearch.value = randomLocation
            updateWeatherForecast(randomLocation)
          },
          (error) => {
            console.error("Error getting location:", error)
            alert("Could not get your current location. Please enter it manually.")
          },
        )
      } else {
        alert("Geolocation is not supported by your browser. Please enter your location manually.")
      }
    })
  }

  // Search button
  const searchBtn = document.querySelector(".search-btn")
  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      const location = locationSearch.value.trim()
      if (location) {
        updateWeatherForecast(location)
      }
    })
  }

  // Enter key in search input
  locationSearch.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const location = locationSearch.value.trim()
      if (location) {
        updateWeatherForecast(location)
        locationDropdown.style.display = "none"
      }
    }
  })

  // Show default weather for Mumbai
  updateWeatherForecast("Mumbai, Maharashtra")
}

// Update weather forecast
function updateWeatherForecast(location) {
  const forecastContainer = document.querySelector(".forecast-container")
  const currentWeatherContainer = document.querySelector(".current-weather")
  const locationDisplay = document.querySelector(".location-display")

  if (!forecastContainer || !currentWeatherContainer || !locationDisplay) return

  // Update location display
  locationDisplay.textContent = location

  // Generate random weather data
  const currentTemp = Math.floor(Math.random() * 20) + 15 // 15-35°C
  const currentCondition = getRandomWeatherCondition()
  const currentHumidity = Math.floor(Math.random() * 50) + 40 // 40-90%
  const currentWindSpeed = Math.floor(Math.random() * 20) + 5 // 5-25 km/h

  // Update current weather
  currentWeatherContainer.innerHTML = `
    <div class="current-weather-icon">
      <i class="${getWeatherIcon(currentCondition)}"></i>
    </div>
    <div class="current-weather-info">
      <div class="current-temp">${currentTemp}°C</div>
      <div class="current-condition">${currentCondition}</div>
      <div class="current-details">
        <div class="detail">
          <i class="fas fa-tint"></i>
          <span>${currentHumidity}%</span>
        </div>
        <div class="detail">
          <i class="fas fa-wind"></i>
          <span>${currentWindSpeed} km/h</span>
        </div>
      </div>
    </div>
  `

  // Clear forecast container
  forecastContainer.innerHTML = ""

  // Generate 7-day forecast
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  const today = new Date()

  for (let i = 0; i < 7; i++) {
    const forecastDate = new Date(today)
    forecastDate.setDate(today.getDate() + i)

    const dayName = days[forecastDate.getDay()]
    const dateStr = `${forecastDate.getDate()}/${forecastDate.getMonth() + 1}`

    const condition = getRandomWeatherCondition()
    const tempHigh = Math.floor(Math.random() * 15) + 25 // 25-40°C
    const tempLow = Math.floor(Math.random() * 10) + 15 // 15-25°C
    const humidity = Math.floor(Math.random() * 50) + 40 // 40-90%
    const windSpeed = Math.floor(Math.random() * 20) + 5 // 5-25 km/h
    const precipitation = Math.floor(Math.random() * 80) // 0-80%

    const forecastDay = document.createElement("div")
    forecastDay.className = "forecast-day"
    forecastDay.innerHTML = `
      <div class="day-header">
        <div class="day-name">${dayName}</div>
        <div class="day-date">${dateStr}</div>
      </div>
      <div class="day-icon">
        <i class="${getWeatherIcon(condition)}"></i>
      </div>
      <div class="day-condition">${condition}</div>
      <div class="day-temp">
        <span class="high">${tempHigh}°C</span>
        <span class="low">${tempLow}°C</span>
      </div>
      <div class="day-details">
        <div class="detail">
          <i class="fas fa-tint"></i>
          <span>${humidity}%</span>
        </div>
        <div class="detail">
          <i class="fas fa-wind"></i>
          <span>${windSpeed} km/h</span>
        </div>
        <div class="detail">
          <i class="fas fa-cloud-rain"></i>
          <span>${precipitation}%</span>
        </div>
      </div>
    `

    forecastContainer.appendChild(forecastDay)
  }

  // Show crop recommendations based on weather
  updateCropRecommendations(currentTemp, currentHumidity)
}

// Get random weather condition
function getRandomWeatherCondition() {
  const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Rainy", "Thunderstorm", "Foggy", "Windy"]
  return conditions[Math.floor(Math.random() * conditions.length)]
}

// Get weather icon based on condition
function getWeatherIcon(condition) {
  switch (condition.toLowerCase()) {
    case "sunny":
      return "fas fa-sun"
    case "partly cloudy":
      return "fas fa-cloud-sun"
    case "cloudy":
      return "fas fa-cloud"
    case "rainy":
      return "fas fa-cloud-rain"
    case "thunderstorm":
      return "fas fa-bolt"
    case "foggy":
      return "fas fa-smog"
    case "windy":
      return "fas fa-wind"
    default:
      return "fas fa-sun"
  }
}

// Update crop recommendations
function updateCropRecommendations(temperature, humidity) {
  const cropRecommendationsContainer = document.querySelector(".crop-recommendations")
  if (!cropRecommendationsContainer) return

  // Define crop recommendations based on temperature and humidity
  let recommendedCrops = []

  if (temperature >= 25 && humidity >= 60) {
    recommendedCrops = ["Rice", "Sugarcane", "Jute", "Cotton"]
  } else if (temperature >= 20 && temperature < 25 && humidity >= 50) {
    recommendedCrops = ["Wheat", "Barley", "Oats", "Mustard"]
  } else if (temperature >= 15 && temperature < 20) {
    recommendedCrops = ["Potatoes", "Peas", "Beans", "Spinach"]
  } else {
    recommendedCrops = ["Carrots", "Radish", "Cabbage", "Cauliflower"]
  }

  // Update crop recommendations
  cropRecommendationsContainer.innerHTML = `
    <h3>Recommended Crops</h3>
    <p>Based on the current weather conditions, the following crops are recommended for planting:</p>
    <ul class="crop-list">
      ${recommendedCrops.map((crop) => `<li>${crop}</li>`).join("")}
    </ul>
    <p>For more detailed recommendations, please consult with our agricultural experts.</p>
  `
}
