function submitFeedback() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const email = document.getElementById("email").value;
  const job = document.getElementById("job").value;
  const designation = document.getElementById("designation").value;
  const product = document.getElementById("product").value;
  const feedback = document.getElementById("feedback").value;
  const userInfo = document.getElementById("userInfo");
  userInfo.style.display = "block";
  document.getElementById("userName").textContent = name;
  document.getElementById("userAge").textContent = age;
  document.getElementById("userEmail").textContent = email;
  document.getElementById("userJob").textContent = job;
  document.getElementById("userDesignation").textContent = designation;
  document.getElementById("userProductChoice").textContent = product;
  document.getElementById("userFeedback").textContent = feedback;
}
document.getElementById("submitBtn").addEventListener("click", submitFeedback);
document
  .getElementById("submitBtn")
  .addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      submitFeedback();
    }
  });
