// Function to load messages from local storage
function loadMessages() {
    const messagesContainer = document.getElementById('messages-container');
    messagesContainer.innerHTML = ''; // Clear existing messages

    // Retrieve messages from local storage
    const messages = JSON.parse(localStorage.getItem('messages')) || [];

    // Display each message
    messages.forEach((message, index) => {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.innerHTML = `
            <strong>${message.name}</strong> (${message.email})<br>
            <p>${message.message}</p>
            <small>Submitted on: ${new Date(message.date).toLocaleString()}</small>
        `;
        messagesContainer.appendChild(messageDiv);
    });
}

// Load messages when the page is loaded
window.onload = loadMessages;