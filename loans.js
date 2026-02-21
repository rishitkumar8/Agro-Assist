class LoanCalculator {
    constructor() {
        this.attachEventListeners();
        this.setupLoanTypes();
    }
  
    setupLoanTypes() {
        const loanTypes = {
            'equipment': {
                minRate: 8.75,
                maxTerm: 7,
                minAmount: 50000,
                maxAmount: 1000000
            },
            'crop': {
                minRate: 7.5,
                maxTerm: 1.5,
                minAmount: 25000,
                maxAmount: 500000
            },
            'land': {
                minRate: 9.5,
                maxTerm: 15,
                minAmount: 500000,
                maxAmount: 5000000
            },
            'irrigation': {
                minRate: 8.25,
                maxTerm: 10,
                minAmount: 100000,
                maxAmount: 2000000
            }
        };
  
        const loanTypeSelect = document.getElementById('loanType');
        loanTypeSelect.addEventListener('change', () => {
            const selectedType = loanTypes[loanTypeSelect.value];
            document.getElementById('interestRate').value = selectedType.minRate;
            document.getElementById('loanTerm').max = selectedType.maxTerm;
            document.getElementById('loanAmount').min = selectedType.minAmount;
            document.getElementById('loanAmount').max = selectedType.maxAmount;
        });
  
        // Set initial values
        const initialType = loanTypes[loanTypeSelect.value];
        document.getElementById('interestRate').value = initialType.minRate;
        document.getElementById('loanTerm').max = initialType.maxTerm;
        document.getElementById('loanAmount').min = initialType.minAmount;
        document.getElementById('loanAmount').max = initialType.maxAmount;
    }
  
    attachEventListeners() {
        document.getElementById('calculateBtn').addEventListener('click', () => this.calculateLoan());
        document.getElementById('viewScheduleBtn').addEventListener('click', () => this.showAmortizationSchedule());
        document.getElementById('applyLoanBtn').addEventListener('click', () => this.applyForLoan());
        document.getElementById('closeModalBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('downloadReceiptBtn').addEventListener('click', (e) => {
            e.preventDefault();
            this.generateReceipt();
        });
    }
  
    calculateLoan() {
        try {
            const amount = parseFloat(document.getElementById('loanAmount').value);
            const annualRate = parseFloat(document.getElementById('interestRate').value);
            const termYears = parseInt(document.getElementById('loanTerm').value);
            
            // Validate inputs
            if (isNaN(amount) || isNaN(annualRate) || isNaN(termYears) || 
                amount <= 0 || annualRate <= 0 || termYears <= 0) {
                throw new Error('Please enter valid positive numbers for all fields');
            }

            const monthlyRate = annualRate / 100 / 12;
            const termMonths = termYears * 12;

            // Calculate monthly payment
            const monthlyPayment = (amount * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / 
                                 (Math.pow(1 + monthlyRate, termMonths) - 1);
            
            const totalPayment = monthlyPayment * termMonths;
            const totalInterest = totalPayment - amount;

            // Format currency with Indian Rupee symbol and thousands separator
            const formatCurrency = (value) => {
                return '₹' + value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
            };

            // Update UI
            document.getElementById('monthlyPayment').textContent = formatCurrency(monthlyPayment);
            document.getElementById('totalPayment').textContent = formatCurrency(totalPayment);
            document.getElementById('totalInterest').textContent = formatCurrency(totalInterest);
            document.getElementById('results').style.display = 'block';
            
        } catch (error) {
            alert(error.message);
        }
    }
  
    showAmortizationSchedule() {
        try {
            const amount = parseFloat(document.getElementById('loanAmount').value);
            const annualRate = parseFloat(document.getElementById('interestRate').value);
            const termYears = parseInt(document.getElementById('loanTerm').value);
            
            if (isNaN(amount) || isNaN(annualRate) || isNaN(termYears) || 
                amount <= 0 || annualRate <= 0 || termYears <= 0) {
                throw new Error('Please calculate loan first with valid values');
            }

            const monthlyRate = annualRate / 100 / 12;
            const termMonths = termYears * 12;
            const monthlyPayment = (amount * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / 
                                 (Math.pow(1 + monthlyRate, termMonths) - 1);

            let balance = amount;
            let scheduleHTML = '';
            const formatCurrency = (value) => {
                return '₹' + value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
            };

            for (let month = 1; month <= termMonths; month++) {
                const interest = balance * monthlyRate;
                const principal = monthlyPayment - interest;
                balance -= principal;

                scheduleHTML += `
                    <tr style="border-bottom: 1px solid #ddd;">
                        <td style="padding: 1rem;">${month}</td>
                        <td style="padding: 1rem;">${formatCurrency(monthlyPayment)}</td>
                        <td style="padding: 1rem;">${formatCurrency(principal)}</td>
                        <td style="padding: 1rem;">${formatCurrency(interest)}</td>
                        <td style="padding: 1rem;">${formatCurrency(Math.abs(balance))}</td>
                    </tr>
                `;
            }

            document.getElementById('scheduleBody').innerHTML = scheduleHTML;
            document.getElementById('amortizationSchedule').style.display = 'block';
            
        } catch (error) {
            alert(error.message);
        }
    }
  
    generateReferralCode() {
        const prefix = document.getElementById('loanType').value.toUpperCase().substring(0, 3);
        const timestamp = Date.now().toString().slice(-6);
        const random = Math.random().toString(36).substring(2, 5).toUpperCase();
        return `${prefix}-${timestamp}-${random}`;
    }
  
    applyForLoan() {
        try {
            console.log('Starting loan application...');
            
            // Validate required elements
            const resultsDiv = document.getElementById('results');
            const referralCodeElement = document.getElementById('referralCode');
            const modal = document.getElementById('referralModal');
            
            if (!resultsDiv || !referralCodeElement || !modal) {
                throw new Error('Required page elements not found');
            }

            // Validate calculation was done
            if (resultsDiv.style.display !== 'block') {
                throw new Error('Please calculate loan details first');
            }

            // Generate and display referral code
            const referralCode = this.generateReferralCode();
            referralCodeElement.textContent = referralCode;
            console.log('Generated referral code:', referralCode);
            
            // Show success modal with message
            if (modal) {
                modal.style.display = 'flex';
                modal.style.alignItems = 'center';
                modal.style.justifyContent = 'center';
                modal.style.zIndex = '1000';
                modal.style.position = 'fixed';
                
                // Display success message
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.innerHTML = `
                    <h3>Loan Application Successful!</h3>
                    <p>Your referral code: <strong>${referralCode}</strong></p>
                    <p>Please download your receipt for reference.</p>
                `;
                modal.appendChild(successMessage);
                
                // Auto-download receipt after 1 second
                setTimeout(() => {
                    this.generateReceipt();
                }, 1000);
            } else {
                throw new Error('Unable to display approval message');
            }
            
        } catch (error) {
            console.error('Loan application failed:', error);
            alert(`Error: ${error.message}`);
        }
    }
  
    closeModal() {
        const modal = document.getElementById('referralModal');
        modal.style.display = 'none';
        modal.style.zIndex = '';
    }
  
    generateReceipt() {
        try {
            console.log('Starting receipt generation...');
            
            // Validate required elements exist
            const amountInput = document.getElementById('loanAmount');
            const rateInput = document.getElementById('interestRate');
            const termInput = document.getElementById('loanTerm');
            const loanTypeSelect = document.getElementById('loanType');
            const referralCodeElement = document.getElementById('referralCode');
            
            if (!amountInput || !rateInput || !termInput || !loanTypeSelect || !referralCodeElement) {
                throw new Error('Required form elements not found');
            }

            // Get values with validation
            const amount = parseFloat(amountInput.value);
            const rate = parseFloat(rateInput.value);
            const term = parseInt(termInput.value);
            const loanType = loanTypeSelect.options[loanTypeSelect.selectedIndex].text;
            const referralCode = referralCodeElement.textContent.trim();
            
            if (isNaN(amount) || isNaN(rate) || isNaN(term) || !referralCode) {
                throw new Error('Invalid loan data - please complete the loan application first');
            }

            const date = new Date().toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            console.log('Generating receipt with data:', {amount, rate, term, loanType, referralCode});
            
            const receipt = `
AGROASSIST LOAN APPLICATION RECEIPT
----------------------------------
Date: ${date}
Referral Code: ${referralCode}

Loan Details:
- Type: ${loanType}
- Amount: ₹${amount.toLocaleString('en-IN')}
- Interest Rate: ${rate}%
- Term: ${term} years

Next Steps:
1. Visit your nearest AgroAssist partner bank
2. Present this receipt and referral code
3. Submit required documentation
4. Complete verification process

Important Note:
This referral code is valid for 30 days from the
date of generation. Please ensure to complete the
loan application process within this period.

For assistance, contact:
Phone: +1 (234) 567-890
Email: support@agroassist.com

Thank you for choosing AgroAssist!
            `;

            console.log('Receipt content generated');
            
            // Create and download file
            const blob = new Blob([receipt], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `AgroAssist_Loan_Receipt_${referralCode}.txt`;
            document.body.appendChild(a);
            a.click();
            
            // Cleanup
            setTimeout(() => {
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
                console.log('Receipt download completed');
            }, 100);
            
        } catch (error) {
            console.error('Receipt generation failed:', error);
            alert(`Error generating receipt: ${error.message}`);
        }
    }
}

// Initialize everything when the page loads
document.addEventListener("DOMContentLoaded", () => {
    // Initialize loan calculator
    new LoanCalculator();
});
