(function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("waitlistForm");
  const emailInput = document.getElementById("email");
  const okMsg = document.getElementById("okMsg");
  const errMsg = document.getElementById("errMsg");

  if (!form || !emailInput) return;

  function isValidEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (okMsg) okMsg.style.display = "none";
    if (errMsg) errMsg.style.display = "none";

    const email = emailInput.value.trim().toLowerCase();
    if(!isValidEmail(email)){
      if (errMsg) errMsg.style.display = "block";
      return;
    }

    const key = "prime_waitlist";
    const current = JSON.parse(localStorage.getItem(key) || "[]");
    if(!current.includes(email)) current.push(email);
    localStorage.setItem(key, JSON.stringify(current));

    if (okMsg) okMsg.style.display = "block";
    emailInput.value = "";
  });
})();