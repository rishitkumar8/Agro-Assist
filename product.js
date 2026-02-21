// Product data
const products = {
    cereals: [
        { id: 'c1', name: 'Rice', price: 100, icon: '🌾' },
        { id: 'c2', name: 'Wheat', price: 80, icon: '🌾' },
        { id: 'c3', name: 'Corn', price: 90, icon: '🌽' },
        { id: 'c4', name: 'Barley', price: 70, icon: '🌾' },
        { id: 'c5', name: 'Oats', price: 60, icon: '🌾' },
        { id: 'c6', name: 'Millet', price: 50, icon: '🌾' },
        { id: 'c7', name: 'Quinoa', price: 120, icon: '🌾' },
        { id: 'c8', name: 'Rye', price: 110, icon: '🌾' },
        { id: 'c9', name: 'Sorghum', price: 95, icon: '🌾' },
        { id: 'c10', name: 'Amaranth', price: 130, icon: '🌾' }
    ],
    vegetables: [
        { id: 'v1', name: 'Tomatoes', price: 30, icon: '🍅' },
        { id: 'v2', name: 'Potatoes', price: 20, icon: '🥔' },
        { id: 'v3', name: 'Carrots', price: 25, icon: '🥕' },
        { id: 'v4', name: 'Onions', price: 15, icon: '🧅' },
        { id: 'v5', name: 'Broccoli', price: 35, icon: '🥦' },
        { id: 'v6', name: 'Spinach', price: 40, icon: '🥬' },
        { id: 'v7', name: 'Bell Peppers', price: 45, icon: '🫑' },
        { id: 'v8', name: 'Cabbage', price: 30, icon: '🥬' },
        { id: 'v9', name: 'Cauliflower', price: 50, icon: '🥦' },
        { id: 'v10', name: 'Eggplant', price: 55, icon: '🍆' }
    ],
    fruits: [
        { id: 'f1', name: 'Apples', price: 60, icon: '🍎' },
        { id: 'f2', name: 'Bananas', price: 40, icon: '🍌' },
        { id: 'f3', name: 'Oranges', price: 50, icon: '🍊' },
        { id: 'f4', name: 'Grapes', price: 70, icon: '🍇' },
        { id: 'f5', name: 'Strawberries', price: 80, icon: '🍓' },
        { id: 'f6', name: 'Mangoes', price: 90, icon: '🥭' },
        { id: 'f7', name: 'Pineapples', price: 100, icon: '🍍' },
        { id: 'f8', name: 'Watermelon', price: 110, icon: '🍉' },
        { id: 'f9', name: 'Peaches', price: 120, icon: '🍑' },
        { id: 'f10', name: 'Cherries', price: 130, icon: '🍒' }
    ],
    pesticides: [
        { id: 'p1', name: 'Organic Pesticide', price: 150, icon: '🌿' },
        { id: 'p2', name: 'Bio Pesticide', price: 200, icon: '🌱' },
        { id: 'p3', name: 'Fungicide', price: 250, icon: '🍄' },
        { id: 'p4', name: 'Herbicide', price: 300, icon: '🌾' },
        { id: 'p5', name: 'Natural Pesticide', price: 350, icon: '🌿' },
        { id: 'p6', name: 'Eco Pesticide', price: 400, icon: '🌱' }
    ],
    insecticides: [
        { id: 'i1', name: 'Organic Insecticide', price: 180, icon: '🐛' },
        { id: 'i2', name: 'Bio Insecticide', price: 220, icon: '🦗' },
        { id: 'i3', name: 'Natural Insecticide', price: 260, icon: '🐜' },
        { id: 'i4', name: 'Eco Insecticide', price: 300, icon: '🐞' },
        { id: 'i5', name: 'Plant Insecticide', price: 340, icon: '🌿' },
        { id: 'i6', name: 'Safe Insecticide', price: 380, icon: '🦋' }
    ]
};

// Plan limits
const planLimits = {
    basic: 5,
    gold: 8,
    premium: 10
};

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const selectedPlan = urlParams.get('plan') || 'basic';
    
    const selectedProducts = new Set();
    const selectedPesticides = new Set();
    const selectedInsecticides = new Set();
    let currentCategory = null;
    const maxSelection = planLimits[selectedPlan];

    // Update selection limit text
    document.getElementById('selectionLimit').textContent = 
        `Based on your ${selectedPlan.charAt(0).toUpperCase() + selectedPlan.slice(1)} Plan, you can select up to ${maxSelection} items`;

    // Category selection
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            currentCategory = category;
            
            document.getElementById('productSelection').classList.remove('hidden');
            
            document.querySelectorAll('.category-card').forEach(c => {
                c.classList.remove('ring-2', 'ring-green-500');
            });
            card.classList.add('ring-2', 'ring-green-500');
            
            populateProducts(category);
        });
    });

    function populateProducts(category) {
        const productsGrid = document.getElementById('productsGrid');
        productsGrid.innerHTML = '';

        products[category].forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = `product-card ${selectedProducts.has(product.id) ? 'selected' : ''} 
                                   bg-white rounded-lg shadow p-4 cursor-pointer hover:shadow-md transition-shadow
                                   ${selectedProducts.has(product.id) ? 'ring-2 ring-green-500' : ''}`;
            productCard.innerHTML = `
                <div class="text-center">
                    <span class="text-3xl mb-2">${product.icon}</span>
                    <h4 class="text-gray-800 font-medium">${product.name}</h4>
                    <p class="text-gray-600">₹${product.price}</p>
                </div>
            `;

            productCard.addEventListener('click', () => toggleProduct(product, productCard));
            productsGrid.appendChild(productCard);
        });

        updateSelectedProductsList();
    }

    function populatePesticidesGrid() {
        const pesticidesGrid = document.getElementById('pesticidesGrid');
        pesticidesGrid.innerHTML = '';

        products.pesticides.forEach(pesticide => {
            const pesticideCard = document.createElement('div');
            pesticideCard.className = `pesticide-card ${selectedPesticides.has(pesticide.id) ? 'selected' : ''} 
                                     bg-white rounded-lg shadow p-4 cursor-pointer hover:shadow-md transition-shadow
                                     ${selectedPesticides.has(pesticide.id) ? 'ring-2 ring-green-500' : ''}`;
            pesticideCard.innerHTML = `
                <div class="text-center">
                    <span class="text-3xl mb-2">${pesticide.icon}</span>
                    <h4 class="text-gray-800 font-medium">${pesticide.name}</h4>
                    <p class="text-gray-600">₹${pesticide.price}</p>
                </div>
            `;

            pesticideCard.addEventListener('click', () => togglePesticide(pesticide, pesticideCard));
            pesticidesGrid.appendChild(pesticideCard);
        });
    }

    function populateInsecticidesGrid() {
        const insecticidesGrid = document.getElementById('insecticidesGrid');
        insecticidesGrid.innerHTML = '';

        products.insecticides.forEach(insecticide => {
            const insecticideCard = document.createElement('div');
            insecticideCard.className = `insecticide-card ${selectedInsecticides.has(insecticide.id) ? 'selected' : ''} 
                                       bg-white rounded-lg shadow p-4 cursor-pointer hover:shadow-md transition-shadow
                                       ${selectedInsecticides.has(insecticide.id) ? 'ring-2 ring-green-500' : ''}`;
            insecticideCard.innerHTML = `
                <div class="text-center">
                    <span class="text-3xl mb-2">${insecticide.icon}</span>
                    <h4 class="text-gray-800 font-medium">${insecticide.name}</h4>
                    <p class="text-gray-600">₹${insecticide.price}</p>
                </div>
            `;

            insecticideCard.addEventListener('click', () => toggleInsecticide(insecticide, insecticideCard));
            insecticidesGrid.appendChild(insecticideCard);
        });
    }

    function toggleProduct(product, card) {
        if (selectedProducts.has(product.id)) {
            selectedProducts.delete(product.id);
            card.classList.remove('ring-2', 'ring-green-500');
        } else if (selectedProducts.size < maxSelection) {
            selectedProducts.add(product.id);
            card.classList.add('ring-2', 'ring-green-500');
        } else {
            alert(`You can only select up to ${maxSelection} items with your ${selectedPlan} plan.`);
            return;
        }
        updateSelectedProductsList();
    }

    function togglePesticide(pesticide, card) {
        if (selectedPesticides.has(pesticide.id)) {
            selectedPesticides.delete(pesticide.id);
            card.classList.remove('ring-2', 'ring-green-500');
        } else {
            selectedPesticides.add(pesticide.id);
            card.classList.add('ring-2', 'ring-green-500');
        }
        updateCheckout();
    }

    function toggleInsecticide(insecticide, card) {
        if (selectedInsecticides.has(insecticide.id)) {
            selectedInsecticides.delete(insecticide.id);
            card.classList.remove('ring-2', 'ring-green-500');
        } else {
            selectedInsecticides.add(insecticide.id);
            card.classList.add('ring-2', 'ring-green-500');
        }
        updateCheckout();
    }

    function updateSelectedProductsList() {
        const selectedProductsList = document.getElementById('selectedProductsList');
        selectedProductsList.innerHTML = '';

        if (selectedProducts.size === 0) {
            selectedProductsList.innerHTML = '<li class="text-gray-500">No products selected yet</li>';
            return;
        }

        const allProducts = [...products.cereals, ...products.vegetables, ...products.fruits];
        
        [...selectedProducts].forEach(productId => {
            const product = allProducts.find(p => p.id === productId);
            if (product) {
                const li = document.createElement('li');
                li.className = 'flex justify-between items-center bg-gray-50 p-2 rounded';
                li.innerHTML = `
                    <span>${product.icon} ${product.name}</span>
                    <div class="flex items-center">
                        <span class="mr-4">₹${product.price}</span>
                        <button class="text-red-500 hover:text-red-700" onclick="event.stopPropagation(); removeProduct('${product.id}')">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `;
                selectedProductsList.appendChild(li);
            }
        });
    }

    // Global function to remove product
    window.removeProduct = function(productId) {
        selectedProducts.delete(productId);
        if (currentCategory) {
            populateProducts(currentCategory);
        }
        updateSelectedProductsList();
    };

    function updateCheckout() {
        const checkoutItems = document.getElementById('checkoutItems');
        checkoutItems.innerHTML = '';
        let total = 0;

        // Add selected products
        const allProducts = [...products.cereals, ...products.vegetables, ...products.fruits];
        [...selectedProducts].forEach(productId => {
            const product = allProducts.find(p => p.id === productId);
            if (product) {
                total += product.price;
                const item = document.createElement('div');
                item.className = 'flex justify-between items-center';
                item.innerHTML = `
                    <span>${product.icon} ${product.name}</span>
                    <span>₹${product.price}</span>
                `;
                checkoutItems.appendChild(item);
            }
        });

        // Add selected pesticides
        [...selectedPesticides].forEach(pesticideId => {
            const pesticide = products.pesticides.find(p => p.id === pesticideId);
            if (pesticide) {
                total += pesticide.price;
                const item = document.createElement('div');
                item.className = 'flex justify-between items-center';
                item.innerHTML = `
                    <span>${pesticide.icon} ${pesticide.name}</span>
                    <span>₹${pesticide.price}</span>
                `;
                checkoutItems.appendChild(item);
            }
        });

        // Add selected insecticides
        [...selectedInsecticides].forEach(insecticideId => {
            const insecticide = products.insecticides.find(i => i.id === insecticideId);
            if (insecticide) {
                total += insecticide.price;
                const item = document.createElement('div');
                item.className = 'flex justify-between items-center';
                item.innerHTML = `
                    <span>${insecticide.icon} ${insecticide.name}</span>
                    <span>₹${insecticide.price}</span>
                `;
                checkoutItems.appendChild(item);
            }
        });

        document.getElementById('totalAmount').textContent = `₹${total}`;
    }

    // Confirm Selection Button
    document.getElementById('confirmSelection').addEventListener('click', () => {
        if (selectedProducts.size === 0) {
            alert('Please select at least one product before confirming.');
            return;
        }

        // Show pesticides selection for gold and premium plans
        if (selectedPlan === 'gold' || selectedPlan === 'premium') {
            document.getElementById('pesticidesSelection').classList.remove('hidden');
            populatePesticidesGrid();
        }

        // Show insecticides selection for premium plan
        if (selectedPlan === 'premium') {
            document.getElementById('insecticidesSelection').classList.remove('hidden');
            populateInsecticidesGrid();
        }

        // Show checkout section
        document.getElementById('checkoutSection').classList.remove('hidden');
        updateCheckout();

        // Hide confirm selection button
        document.getElementById('confirmSelection').classList.add('hidden');
    });

    // Proceed to Payment Button
    document.getElementById('proceedToPayment').addEventListener('click', () => {
        alert('Thank you for your purchase! This is a demo, no actual payment will be processed.');
        window.location.href = 'index.html';
    });
});