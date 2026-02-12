
document.addEventListener("DOMContentLoaded", () => {
  const subscribeButtons = document.querySelectorAll(".subscribe-button");
  const addCalendarButtons = document.querySelectorAll(".add-calendar-button");

  const addNewsletterButton = document.querySelector(".newsletter__button");

  subscribeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      alert("Subscribed to match notifications!");
    });
  });

  addCalendarButtons.forEach((button) => {
    button.addEventListener("click", () => {
      alert("Match added to your calendar!");
    });
  });

  addNewsletterButton.addEventListener("click", () => {
    alert("You have successfully been subscribed to our newsletter!");
  });
});
