// Contact form validation
const form = document.getElementById("form");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const msg = document.getElementById("msg").value.trim();

  if (name === "" || phone === "" || msg === "") {
    result.style.color = "red";
    result.textContent = "Please fill all fields!";
  } else if (isNaN(phone) || phone.length < 8) {
    result.style.color = "red";
    result.textContent = "Enter a valid phone number!";
  } else {
    result.style.color = "green";
    result.textContent = "Thank you " + name + "! We will contact you soon.";
    form.reset();
  }
});