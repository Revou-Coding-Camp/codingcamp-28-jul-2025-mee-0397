
document.addEventListener("DOMContentLoaded", function() {
  const username = document.getElementById("username");
  const inputName = document.getElementById("name");
  username.textContent = inputName.value;

  document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    const result = `
      <h3>Form Submitted</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Message:</strong> ${message}</p>
    `;
    document.getElementById("formResult").innerHTML = result;
  });
});
