document.addEventListener("DOMContentLoaded", () => {
  // Initialize mobile menu
  initMobileMenu()

  // Initialize language selector
  initLanguageSelector()

  // Initialize contact form validation
  initContactForm()

  // Initialize FAQ accordion
  initFaqAccordion()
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

// Contact Form Validation
function initContactForm() {
  const contactForm = document.getElementById("contactForm")
  if (!contactForm) return

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault()

    // Reset error messages
    document.getElementById("nameError").textContent = ""
    document.getElementById("emailError").textContent = ""
    document.getElementById("subjectError").textContent = ""
    document.getElementById("messageError").textContent = ""

    // Get form values
    const name = document.getElementById("name").value.trim()
    const email = document.getElementById("email").value.trim()
    const subject = document.getElementById("subject").value.trim()
    const message = document.getElementById("message").value.trim()

    // Validate name
    if (!name) {
      document.getElementById("nameError").textContent = "Please enter your name"
      return
    }

    // Validate email
    if (!email) {
      document.getElementById("emailError").textContent = "Please enter your email address"
      return
    } else if (!isValidEmail(email)) {
      document.getElementById("emailError").textContent = "Please enter a valid email address"
      return
    }

    // Validate subject
    if (!subject) {
      document.getElementById("subjectError").textContent = "Please enter a subject"
      return
    }

    // Validate message
    if (!message) {
      document.getElementById("messageError").textContent = "Please enter your message"
      return
    } else if (message.length < 10) {
      document.getElementById("messageError").textContent = "Your message is too short"
      return
    }

    // If validation passes, simulate form submission
    simulateFormSubmission(name, email, subject, message)
  })
}

// Helper function to validate email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Simulate form submission
function simulateFormSubmission(name, email, subject, message) {
  // Show loading state
  const submitButton = document.querySelector("#contactForm button[type='submit']")
  const originalText = submitButton.textContent
  submitButton.textContent = "Sending..."
  submitButton.disabled = true

  // Simulate API call with timeout
  setTimeout(() => {
    // In a real app, this would be an API call to send the message

    // Show success message
    const contactForm = document.getElementById("contactForm")
    contactForm.innerHTML = `
      <div class="success-message">
        <div class="success-icon">
          <i class="fas fa-check-circle"></i>
        </div>
        <h3>Message Sent Successfully!</h3>
        <p>Thank you for contacting us, ${name}. We'll get back to you as soon as possible.</p>
      </div>
    `

    // Add success message styles
    const style = document.createElement("style")
    style.textContent = `
      .success-message {
        text-align: center;
        padding: 2rem;
      }
      
      .success-icon {
        font-size: 4rem;
        color: var(--success-color);
        margin-bottom: 1.5rem;
        animation: scaleIn 0.5s ease;
      }
      
      .success-message h3 {
        margin-bottom: 1rem;
      }
      
      @keyframes scaleIn {
        0% {
          transform: scale(0);
        }
        70% {
          transform: scale(1.2);
        }
        100% {
          transform: scale(1);
        }
      }
    `
    document.head.appendChild(style)
  }, 2000)
}

// FAQ Accordion
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item")
  if (faqItems.length === 0) return

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question")

    question.addEventListener("click", () => {
      // Toggle active class on clicked item
      item.classList.toggle("active")

      // Close other items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active")
        }
      })
    })
  })
}

document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent the default form submission

  // Get form values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;

  // Create a message object
  const messageObject = {
      name: name,
      email: email,
      subject: subject,
      message: message,
      date: new Date().toISOString()
  };

  // Retrieve existing messages from local storage
  const messages = JSON.parse(localStorage.getItem('messages')) || [];

  // Add the new message to the array
  messages.push(messageObject);})

  // Save the updated messages array back to local
