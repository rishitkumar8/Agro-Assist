document.addEventListener("DOMContentLoaded", () => {
  // Initialize mobile menu
  initMobileMenu()

  // Initialize form validation
  initFormValidation()

  // Initialize password toggle
  initPasswordToggle()

  // Check for redirect parameters
  checkRedirectParams()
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

// Form Validation
function initFormValidation() {
  const loginForm = document.getElementById("loginForm")

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault()

      // Reset error messages
      document.getElementById("emailError").textContent = ""
      document.getElementById("passwordError").textContent = ""

      // Get form values
      const email = document.getElementById("email").value.trim()
      const password = document.getElementById("password").value.trim()

      // Validate email
      if (!email) {
        document.getElementById("emailError").textContent = "Email is required"
        return
      } else if (!isValidEmail(email)) {
        document.getElementById("emailError").textContent = "Please enter a valid email address"
        return
      }

      // Validate password
      if (!password) {
        document.getElementById("passwordError").textContent = "Password is required"
        return
      } else if (password.length < 6) {
        document.getElementById("passwordError").textContent = "Password must be at least 6 characters"
        return
      }

      // If validation passes, simulate login
      simulateLogin(email, password)
    })
  }

  const signupForm = document.getElementById("signupForm")

  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault()

      // Reset error messages
      document.getElementById("nameError").textContent = ""
      document.getElementById("emailError").textContent = ""
      document.getElementById("passwordError").textContent = ""
      document.getElementById("confirmPasswordError").textContent = ""

      // Get form values
      const name = document.getElementById("name").value.trim()
      const email = document.getElementById("email").value.trim()
      const password = document.getElementById("password").value.trim()
      const confirmPassword = document.getElementById("confirmPassword").value.trim()
      const govtId = document.getElementById("govtId").value.trim()
      const location = document.getElementById("location").value.trim()
      const landImages = document.getElementById("landImages").files

      // Validate name
      if (!name) {
        document.getElementById("nameError").textContent = "Name is required"
        return
      } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        document.getElementById("nameError").textContent = "Name should contain only letters"
        return
      }

      // Validate email
      if (!email) {
        document.getElementById("emailError").textContent = "Email is required"
        return
      } else if (!isValidEmail(email)) {
        document.getElementById("emailError").textContent = "Please enter a valid email address"
        return
      }

      // Validate password
      if (!password) {
        document.getElementById("passwordError").textContent = "Password is required"
        return
      } else if (password.length < 6) {
        document.getElementById("passwordError").textContent = "Password must be at least 6 characters"
        return
      }

      // Validate confirm password
      if (!confirmPassword) {
        document.getElementById("confirmPasswordError").textContent = "Please confirm your password"
        return
      } else if (password !== confirmPassword) {
        document.getElementById("confirmPasswordError").textContent = "Passwords do not match"
        return
      }

      // Validate government ID
      if (!govtId) {
        document.getElementById("govtIdError").textContent = "Government ID is required"
        return
      } else if (!/^\d+$/.test(govtId)) {
        document.getElementById("govtIdError").textContent = "Government ID should contain only numbers"
        return
      }

      // Validate location
      if (!location) {
        document.getElementById("locationError").textContent = "Farm location is required"
        return
      }

      // Validate terms checkbox
      const termsChecked = document.getElementById("terms").checked
      if (!termsChecked) {
        document.getElementById("terms").focus()
        document.getElementById("terms").parentElement.style.color = "var(--error-color)"
        return
      }

      // Validate land images
      if (landImages.length < 2) {
        document.getElementById("landImagesError").textContent = "Please upload at least 2 land images"
        return
      }

      // Check if there's a selected plan in session storage
      const selectedPlan = sessionStorage.getItem("selectedPlan")

      if (selectedPlan) {
        // Show subscription payment modal
        showSubscriptionPaymentModal(name, email, selectedPlan)
      } else {
        // Show subscription selection modal
        showSubscriptionSelectionModal(name, email, password)
      }
    })
  }
}

// Password Toggle
function initPasswordToggle() {
  const toggleButtons = document.querySelectorAll(".toggle-password")

  toggleButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const input = this.parentElement.querySelector("input")
      const icon = this.querySelector("i")

      if (input.type === "password") {
        input.type = "text"
        icon.classList.remove("fa-eye")
        icon.classList.add("fa-eye-slash")
      } else {
        input.type = "password"
        icon.classList.remove("fa-eye-slash")
        icon.classList.add("fa-eye")
      }
    })
  })
}

// Check for redirect parameters
function checkRedirectParams() {
  const urlParams = new URLSearchParams(window.location.search)
  const redirect = urlParams.get("redirect")
  const plan = urlParams.get("plan")

  if (redirect) {
    // Store redirect info in session storage
    sessionStorage.setItem("redirectUrl", redirect)
    if (plan) {
      sessionStorage.setItem("selectedPlan", plan)
    }
  }
}

// Helper Functions
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function validateCredentials(email, password) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email);
  return user && user.password === password;
}

function simulateLogin(email, password) {
  // Show loading state
  const submitButton = document.querySelector("#loginForm button[type='submit']");
  const originalText = submitButton.textContent;
  submitButton.textContent = "Logging in...";
  submitButton.disabled = true;

  setTimeout(() => {
    if (validateCredentials(email, password)) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      // Set a default name if not already set
      if (!localStorage.getItem("userName")) {
        localStorage.setItem("userName", email.split("@")[0]);
      }

      // Check if there's a redirect URL in session storage
      const redirectUrl = sessionStorage.getItem("redirectUrl");
      if (redirectUrl) {
        // Check if there's a selected plan in session storage
        const selectedPlan = sessionStorage.getItem("selectedPlan");

        // If there's a selected plan, show payment modal
        if (selectedPlan) {
          // Remove loading state
          submitButton.textContent = originalText;
          submitButton.disabled = false;

          // Show subscription payment modal
          showSubscriptionPaymentModal(localStorage.getItem("userName"), email, selectedPlan);
        } else {
          window.location.href = redirectUrl;
        }

        sessionStorage.removeItem("redirectUrl");
        sessionStorage.removeItem("selectedPlan");
      } else {
        window.location.href = "index.html";
      }
    } else {
      // Show error message
      document.getElementById("passwordError").textContent = "Invalid email or password";
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }
  }, 1500);
}

function storeUserCredentials(name, email, password) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  
  // Check if user already exists
  if (users.some(user => user.email === email)) {
    return false;
  }

  // Add new user
  users.push({
    name,
    email,
    password
  });

  localStorage.setItem("users", JSON.stringify(users));
  return true;
}

function simulateSignup(name, email, password, subscription = null) {
  // Get verification data
  const govtId = document.getElementById("govtId").value.trim();
  const location = document.getElementById("location").value.trim();
  const landImages = Array.from(document.getElementById("landImages").files).map(file => file.name);
  
  // Show loading state
  const submitButton = document.querySelector("#signupForm button[type='submit']");
  const originalText = submitButton.textContent;
  submitButton.textContent = "Creating account...";
  submitButton.disabled = true;

  setTimeout(() => {
    if (storeUserCredentials(name, email, password)) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userGovtId", govtId);
      localStorage.setItem("userLocation", location);
      localStorage.setItem("userLandImages", JSON.stringify(landImages));

      // Set subscription if provided
      if (subscription) {
        localStorage.setItem("userSubscription", subscription);
        localStorage.setItem("subscriptionDate", new Date().toISOString());
      }

      // Check if there's a redirect URL in session storage
      const redirectUrl = sessionStorage.getItem("redirectUrl");
      if (redirectUrl) {
        window.location.href = redirectUrl;
        sessionStorage.removeItem("redirectUrl");
        sessionStorage.removeItem("selectedPlan");
      } else {
        window.location.href = "index.html";
      }
    } else {
      // Show error message
      document.getElementById("emailError").textContent = "Email already registered";
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }
  }, 1500);
}

// Show subscription selection modal
function showSubscriptionSelectionModal(name, email, password) {
  // Create modal
  const modal = document.createElement("div")
  modal.className = "modal"
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3>Choose a Subscription Plan</h3>
        <button class="close-btn"><i class="fas fa-times"></i></button>
      </div>
      <div class="modal-body">
        <p>Select a subscription plan to enhance your farming experience:</p>
        
        <div class="subscription-options">
          <div class="subscription-option" data-plan="basic">
            <div class="option-header">
              <h4>Basic Plan</h4>
              <div class="option-price">₹499/month</div>
            </div>
            <ul class="option-features">
              <li><i class="fas fa-check"></i> Weather forecasts</li>
              <li><i class="fas fa-check"></i> Crop recommendations</li>
              <li><i class="fas fa-check"></i> Community forum access</li>
              <li><i class="fas fa-check"></i> Basic equipment rental</li>
            </ul>
            <button class="btn btn-outline btn-block select-plan-btn" data-plan="basic">Select Basic</button>
          </div>
          
          <div class="subscription-option" data-plan="gold">
            <div class="option-header">
              <h4>Gold Plan</h4>
              <div class="option-price">₹999/month</div>
            </div>
            <ul class="option-features">
              <li><i class="fas fa-check"></i> All Basic features</li>
              <li><i class="fas fa-check"></i> Weather alerts</li>
              <li><i class="fas fa-check"></i> Advanced crop analytics</li>
              <li><i class="fas fa-check"></i> Priority equipment rental</li>
            </ul>
            <button class="btn btn-outline btn-block select-plan-btn" data-plan="gold">Select Gold</button>
          </div>
          
          <div class="subscription-option recommended" data-plan="premium">
            <div class="recommended-badge">Recommended</div>
            <div class="option-header">
              <h4>Premium Plan</h4>
              <div class="option-price">₹1,499/month</div>
            </div>
            <ul class="option-features">
              <li><i class="fas fa-check"></i> All Gold features</li>
              <li><i class="fas fa-check"></i> Seasonal outlook</li>
              <li><i class="fas fa-check"></i> Expert consultation</li>
              <li><i class="fas fa-check"></i> Exclusive equipment access</li>
            </ul>
            <button class="btn btn-primary btn-block select-plan-btn" data-plan="premium">Select Premium</button>
          </div>
        </div>
        
        <div class="skip-subscription">
          <button id="skipSubscriptionBtn">Skip for now</button>
        </div>
      </div>
    </div>
  `

  // Add modal to body
  document.body.appendChild(modal)

  // Add modal styles
  const style = document.createElement("style")
  style.textContent = `
    .modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }
    
    .modal-content {
      background-color: white;
      border-radius: var(--border-radius);
      width: 90%;
      max-width: 900px;
      max-height: 90vh;
      overflow: hidden;
      box-shadow: var(--box-shadow);
    }
    
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid var(--border-color);
    }
    
    .modal-header h3 {
      margin: 0;
    }
    
    .close-btn {
      background: none;
      border: none;
      font-size: 1.2rem;
      cursor: pointer;
      color: var(--text-muted);
    }
    
    .modal-body {
      padding: 1.5rem;
      max-height: calc(90vh - 4rem);
      overflow-y: auto;
    }
    
    .subscription-options {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin: 2rem 0;
    }
    
    .subscription-option {
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      padding: 1.5rem;
      position: relative;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    
    .subscription-option:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
    }
    
    .subscription-option.recommended {
      border-color: var(--primary-color);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .recommended-badge {
      position: absolute;
      top: -10px;
      right: 10px;
      background-color: var(--primary-color);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    
    .option-header {
      text-align: center;
      margin-bottom: 1.5rem;
    }
    
    .option-header h4 {
      margin-bottom: 0.5rem;
    }
    
    .option-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
    }
    
    .option-features {
      list-style: none;
      padding: 0;
      margin-bottom: 1.5rem;
    }
    
    .option-features li {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
    }
    
    .option-features i {
      color: var(--primary-color);
    }
    
    .skip-subscription {
      text-align: center;
      margin-top: 1.5rem;
    }
    
    .skip-subscription button {
      background: none;
      border: none;
      color: var(--text-muted);
      text-decoration: underline;
      cursor: pointer;
    }
    
    .skip-subscription button:hover {
      color: var(--text-color);
    }
    
    @media (max-width: 768px) {
      .subscription-options {
        grid-template-columns: 1fr;
      }
    }
  `
  document.head.appendChild(style)

  // Show modal
  setTimeout(() => {
    modal.classList.add("active")
  }, 10)

  // Close modal when clicking close button
  const closeBtn = modal.querySelector(".close-btn")
  closeBtn.addEventListener("click", () => {
    modal.remove()
  })

  // Close modal when clicking outside
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.remove()
    }
  })

  // Handle plan selection
  const selectPlanButtons = modal.querySelectorAll(".select-plan-btn")
  selectPlanButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const plan = button.getAttribute("data-plan")
      modal.remove()
      showSubscriptionPaymentModal(name, email, plan)
    })
  })

  // Handle skip subscription
  const skipSubscriptionBtn = modal.querySelector("#skipSubscriptionBtn")
  if (skipSubscriptionBtn) {
    skipSubscriptionBtn.addEventListener("click", () => {
      modal.remove()
      simulateSignup(name, email, password)
    })
  }
}

// Show subscription payment modal
function showSubscriptionPaymentModal(name, email, plan) {
  // Get plan details
  const planDetails = {
    basic: {
      name: "Basic Plan",
      price: "₹499/month",
      features: ["Weather forecasts", "Crop recommendations", "Community forum access", "Basic equipment rental"],
    },
    gold: {
      name: "Gold Plan",
      price: "₹999/month",
      features: ["All Basic features", "Weather alerts", "Advanced crop analytics", "Priority equipment rental"],
    },
    premium: {
      name: "Premium Plan",
      price: "₹1,499/month",
      features: ["All Gold features", "Seasonal outlook", "Expert consultation", "Exclusive equipment access"],
    },
  }

  const selectedPlan = planDetails[plan.toLowerCase()] || planDetails.basic

  // Create modal
  const modal = document.createElement("div")
  modal.className = "modal"
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3>Complete Your Subscription</h3>
        <button class="close-btn"><i class="fas fa-times"></i></button>
      </div>
      <div class="modal-body">
        <div class="subscription-summary">
          <div class="summary-row">
            <span>Plan:</span>
            <span>${selectedPlan.name}</span>
          </div>
          <div class="summary-row">
            <span>Price:</span>
            <span>${selectedPlan.price}</span>
          </div>
          <div class="summary-row">
            <span>Billing:</span>
            <span>Monthly</span>
          </div>
        </div>
        
        <h4>Payment Information</h4>
        <form id="paymentForm">
          <div class="form-group">
            <label for="cardName">Name on Card</label>
            <input type="text" id="cardName" name="cardName" class="form-input" required>
          </div>
          
          <div class="form-group">
            <label for="cardNumber">Card Number</label>
            <input type="text" id="cardNumber" name="cardNumber" class="form-input" placeholder="XXXX XXXX XXXX XXXX" required>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label for="expiryDate">Expiry Date</label>
              <input type="text" id="expiryDate" name="expiryDate" class="form-input" placeholder="MM/YY" required>
            </div>
            
            <div class="form-group">
              <label for="cvv">CVV</label>
              <input type="text" id="cvv" name="cvv" class="form-input" placeholder="XXX" required>
            </div>
          </div>
          
          <div class="form-group">
            <label for="billingAddress">Billing Address</label>
            <input type="text" id="billingAddress" name="billingAddress" class="form-input" required>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label for="city">City</label>
              <input type="text" id="city" name="city" class="form-input" required>
            </div>
            
            <div class="form-group">
              <label for="zipCode">ZIP Code</label>
              <input type="text" id="zipCode" name="zipCode" class="form-input" required>
            </div>
          </div>
          
          <button type="submit" class="btn btn-primary btn-block">Complete Payment</button>
        </form>
      </div>
    </div>
  `

  // Add modal to body
  document.body.appendChild(modal)

  // Add modal styles
  const style = document.createElement("style")
  style.textContent = `
    .subscription-summary {
      background-color: var(--bg-light);
      border-radius: var(--border-radius);
      padding: 1rem;
      margin-bottom: 1.5rem;
    }
    
    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
    }
    
    .summary-row:last-child {
      margin-bottom: 0;
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    
    @media (max-width: 576px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `
  document.head.appendChild(style)

  // Show modal
  setTimeout(() => {
    modal.classList.add("active")
  }, 10)

  // Close modal when clicking close button
  const closeBtn = modal.querySelector(".close-btn")
  closeBtn.addEventListener("click", () => {
    modal.remove()
  })

  // Close modal when clicking outside
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.remove()
    }
  })

  // Handle payment form submission
  const paymentForm = modal.querySelector("#paymentForm")
  if (paymentForm) {
    paymentForm.addEventListener("submit", (event) => {
      event.preventDefault()

      // Show loading state
      const submitButton = paymentForm.querySelector("button[type='submit']")
      const originalText = submitButton.textContent
      submitButton.textContent = "Processing..."
      submitButton.disabled = true

      // Simulate payment processing
      setTimeout(() => {
        // Remove modal
        modal.remove()

        // Show success message
        const successModal = document.createElement("div")
        successModal.className = "modal"
        successModal.innerHTML = `
          <div class="modal-content">
            <div class="modal-header">
              <h3>Payment Successful</h3>
              <button class="close-btn"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body text-center">
              <div class="success-icon">
                <i class="fas fa-check-circle"></i>
              </div>
              <h4>Thank You!</h4>
              <p>Your subscription to ${selectedPlan.name} has been activated.</p>
              <button class="btn btn-primary continue-btn">Continue to Dashboard</button>
            </div>
          </div>
        `

        // Add success modal styles
        const successStyle = document.createElement("style")
        successStyle.textContent = `
          .text-center {
            text-align: center;
          }
          
          .success-icon {
            font-size: 4rem;
            color: var(--success-color);
            margin-bottom: 1rem;
          }
          
          .continue-btn {
            margin-top: 1.5rem;
          }
        `
        document.head.appendChild(successStyle)

        // Add success modal to body
        document.body.appendChild(successModal)

        // Show success modal
        setTimeout(() => {
          successModal.classList.add("active")
        }, 10)

        // Close success modal when clicking close button
        const closeSuccessBtn = successModal.querySelector(".close-btn")
        closeSuccessBtn.addEventListener("click", () => {
          successModal.remove()
          simulateSignup(name, email, null, plan)
        })

        // Close success modal when clicking outside
        successModal.addEventListener("click", (event) => {
          if (event.target === successModal) {
            successModal.remove()
            simulateSignup(name, email, null, plan)
          }
        })

        // Handle continue button
        const continueBtn = successModal.querySelector(".continue-btn")
        continueBtn.addEventListener("click", () => {
          successModal.remove()
          simulateSignup(name, email, null, plan)
        })
      }, 2000)
    })
  }
}
