document.addEventListener('DOMContentLoaded', () => {
    initSubscriptionPlans();
});

function initSubscriptionPlans() {
    const planButtons = document.querySelectorAll('[data-plan]');
    
    planButtons.forEach(button => {
        button.addEventListener('click', handlePlanSelection);
    });
}

function handlePlanSelection(event) {
    const button = event.currentTarget;
    const planName = button.getAttribute('data-plan');
    const planCard = button.closest('.plan-card');
    const price = planCard.querySelector('.price').textContent;
    
    showSubscriptionModal(planName, price);
}

function showSubscriptionModal(planName, price) {
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${planName.charAt(0).toUpperCase() + planName.slice(1)} Plan Subscription</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <div class="subscription-summary">
                    <div class="summary-row">
                        <span>Selected Plan:</span>
                        <span>${planName.charAt(0).toUpperCase() + planName.slice(1)} Plan</span>
                    </div>
                    <div class="summary-row">
                        <span>Price:</span>
                        <span>${price}</span>
                    </div>
                    <div class="summary-row">
                        <span>Billing:</span>
                        <span>Annual</span>
                    </div>
                </div>
                
                <form id="subscriptionForm" class="subscription-form">
                    <div class="form-group">
                        <label for="name">Full Name</label>
                        <input type="text" id="name" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email Address</label>
                        <input type="email" id="email" required>
                    </div>
                    <div class="form-group">
                        <label for="phone">Phone Number</label>
                        <input type="tel" id="phone" required>
                    </div>
                    <div class="form-group">
                        <label for="location">Farm Location</label>
                        <input type="text" id="location" required>
                    </div>
                    <button type="submit" class="btn btn-primary">Proceed to Payment</button>
                </form>
            </div>
        </div>
    `;

    // Add modal to body
    document.body.appendChild(modal);

    // Add modal styles
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background: white;
            width: 90%;
            max-width: 500px;
            margin: 2rem auto;
            border-radius: 16px;
            padding: 2rem;
            position: relative;
            animation: slideIn 0.3s ease;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
        }
        
        .close-btn {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--text-muted);
        }
        
        .subscription-summary {
            background: var(--primary-light);
            padding: 1.5rem;
            border-radius: 8px;
            margin-bottom: 2rem;
        }
        
        .summary-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 0.5rem;
        }
        
        .subscription-form .form-group {
            margin-bottom: 1rem;
        }
        
        .subscription-form label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
        }
        
        .subscription-form input {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid var(--border-color);
            border-radius: 8px;
            font-size: 1rem;
        }
        
        .subscription-form input:focus {
            outline: none;
            border-color: var(--primary-color);
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from {
                transform: translateY(-50px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(modalStyles);

    // Show modal
    setTimeout(() => {
        modal.style.display = 'block';
    }, 10);

    // Handle close button
    const closeBtn = modal.querySelector('.close-btn');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });

    // Handle click outside modal
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Handle form submission
    const form = modal.querySelector('#subscriptionForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success message and redirect to products page
        modal.querySelector('.modal-content').innerHTML = `
            <div class="success-message" style="text-align: center; padding: 2rem;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--primary-color); margin-bottom: 1.5rem;"></i>
                <h3>Subscription Successful!</h3>
                <p>Thank you for subscribing to our ${planName} plan.</p>
                <p>You will be redirected to product selection.</p>
            </div>
        `;
        
        // Redirect to products page after 2 seconds
        setTimeout(() => {
            window.location.href = `products.html?plan=${planName}`;
        }, 2000);
    });
}