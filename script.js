// Typing effect
const typedEl = document.querySelector('.typed-text');
if (typedEl) {
  const words = ["Train. Track. Transform.", "Join the Pulse.", "Feel Stronger Every Day."];
  let i = 0, j = 0, current = "", isDeleting = false;
  function type() {
    current = words[i];
    typedEl.textContent = current.substring(0, j);
    j = isDeleting ? j - 1 : j + 1;
    if (!isDeleting && j === current.length + 1) { isDeleting = true; setTimeout(type, 1000); return; }
    if (isDeleting && j === 0) { isDeleting = false; i = (i + 1) % words.length; }
    setTimeout(type, isDeleting ? 50 : 100);
  }
  type();
}

// Form validation
const regForm = document.getElementById("regForm");
if (regForm) {
  regForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (name.length < 3) return alert("Name must be at least 3 characters!");
    if (!email.includes("@")) return alert("Enter a valid email!");
    if (phone.length < 10) return alert("Phone number too short!");

    document.getElementById("successMsg").classList.remove("d-none");
    regForm.reset();
  });
}
