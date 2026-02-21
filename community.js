// [Previous code remains unchanged until the newDiscussionBtn event listener]

    newDiscussionBtn.addEventListener("click", () => {
      // Check if user is logged in
      if (localStorage.getItem("isLoggedIn") !== "true") {
        alert("Please log in to start a new discussion")
        window.location.href = "login.html?redirect=community.html"
        return
      }

      // Check subscription status
      const subscription = localStorage.getItem("userSubscription");
      if (!subscription) {
        alert("Please select a subscription plan to continue");
        window.location.href = "subscription.html";
        return;
      }

      newDiscussionModal.classList.add("active");
    });

// [Rest of the original code remains unchanged]

// In the handleVote function:
function handleVote(event) {
  const button = event.currentTarget;
  
  // Check if user is logged in
  if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please log in to vote on discussions");
    window.location.href = "login.html?redirect=community.html";
    return;
  }

  // Check for premium features
  if (button.classList.contains("premium-feature")) {
    const subscription = localStorage.getItem("userSubscription");
    if (subscription !== "gold" && subscription !== "premium") {
      alert("This feature requires a Gold or Premium subscription");
      window.location.href = "subscription.html";
      return;
    }
  }

  // [Rest of the original voting logic]
}
