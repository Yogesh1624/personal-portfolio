const animatedSections = document.querySelectorAll(".animate");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.3
});
animatedSections.forEach(section => {
  observer.observe(section);
});
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const formMessage = document.getElementById("formMessage");
  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please fill in all the fields correctly.";
    return;
  }
  formMessage.style.color = "green";
  formMessage.textContent = "Thank you! Your message has been sent.";
  name.value = "";
  email.value = "";
  message.value = "";
  setTimeout(() => {
    formMessage.textContent = "";
  }, 5000);
});
