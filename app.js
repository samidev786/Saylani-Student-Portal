let cnic1 = "";
let pass1 = "";

function saveFunc(event) {
  if (event) event.preventDefault();
  cnic1 = document.getElementById("cnic-input").value;
  pass1 = document.getElementById("password-input1").value;

  // Save
  localStorage.setItem("cnic", cnic1);
  localStorage.setItem("password", pass1);

  console.log("Saved:", cnic1, pass1);
  alert("✅ Password Generated Successfully!")
}

function checkFunc(event) {
  if (event) event.preventDefault();

  // Get stored
  const storedCnic = localStorage.getItem("cnic");
  const storedPass = localStorage.getItem("password");

  // Get entered
  const cnic2 = document.getElementById("exampleInputCNIC1").value;
  const pass2 = document.getElementById("exampleInputPassword1").value;

  console.log("Stored:", storedCnic, storedPass);
  console.log("Entered:", cnic2, pass2);

  if (storedCnic === cnic2 && storedPass === pass2) {
    window.location.href = "./pages/dashboard.html";
  } else{
    document.getElementById("result").innerText = "invalid Password or CNIC"
  }
}
