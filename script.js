const newYear = new Date("January 1, 2026 00:00:00").getTime();


const timer = setInterval(() => {
  const now = new Date().getTime();
  const distance = newYear - now;

  if (distance <= 0) {
    document.getElementById("countdown-page").style.display = "none";
    document.getElementById("main-site").style.display = "block";
    setTimeout(() => {
  document.querySelector(".newyear-message").style.display = "none";
}, 4000);
    clearInterval(timer);
  } else {
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("timer").innerHTML =
      `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }
}, 1000);
