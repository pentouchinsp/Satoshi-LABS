document.addEventListener("DOMContentLoaded", () => {
  const countdown = document.getElementById("countdown");
  const targetDate = new Date();
  targetDate.setHours(14, 0, 0, 0); // today at 14:00 UTC

  function updateCountdown() {
    const now = new Date();
    const distance = targetDate - now;

    if (distance <= 0) {
      countdown.textContent = "We are live 🚀";
      clearInterval(interval);
      return;
    }

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdown.textContent = `${hours}h ${minutes}m ${seconds}s`;
  }

  updateCountdown();
  const interval = setInterval(updateCountdown, 1000);
});
