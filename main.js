function loadChapter(value) {
  let content = document.getElementById("chapterContent");

  if (value === "chapter1") {
    content.innerHTML = `
      <h2>Chapter 1: If & If Else Statements</h2>
      <pre>
// Example 1: Check age
let age = 18;
if (age >= 18) {
  document.write("You are an adult.<br>");
} else {
  document.write("You are a minor.<br>");
}

// Example 2: Check marks
let marks = 75;
if (marks >= 50) {
  document.write("You passed the exam.<br>");
} else {
  document.write("You failed.<br>");
}
      </pre>
      <button onclick="runChapter1()">▶ Run Code</button>
      <div id="output"></div>
    `;
  }

  else if (value === "chapter2") {
    content.innerHTML = `
      <h2>Chapter 2: For & While Loops</h2>
      <pre>
// For Loop Example
for (let d = 1; d <= 3; d++) {
  document.write("Day " + d + ": dhar dhaqid<br>");
}

// While Loop Example
let w = 1;
while (w <= 3) {
  document.write("Glass " + w + ": cab biyo<br>");
  w++;
}
      </pre>
      <button onclick="runChapter2()">▶ Run Code</button>
      <div id="output"></div>
    `;
  }

  else if (value === "assignment") {
    content.innerHTML = `
      <h2>Assignment: Create User Account</h2>
      <form id="signupForm">
        <input type="text" id="fullname" placeholder="Full Name"><br>
        <input type="text" id="username" placeholder="Username"><br>
        <input type="email" id="email" placeholder="Email"><br>
        <input type="password" id="password" placeholder="Password"><br>
        <input type="password" id="confirmPassword" placeholder="Confirm Password"><br>
        <input type="button" value="Create Account" onclick="createUser()">
      </form>
    `;
  }

  else {
    content.innerHTML = <p>Click a button above to view chapter content.</p>;
  }
}

// Run chapter 1
function runChapter1() {
  let output = document.getElementById("output");
  output.innerHTML = `
  <b>Output:</b><br>
  You are an adult.<br>
  You passed the exam.<br>
  `;
}

// Run chapter 2
function runChapter2() {
  let output = document.getElementById("output");
  output.innerHTML = `
  <b>Output:</b><br>
  Day 1: dhar dhaqid<br>
  Day 2: dhar dhaqid<br>
  Day 3: dhar dhaqid<br>
  Glass 1: cab biyo<br>
  Glass 2: cab biyo<br>
  Glass 3: cab biyo<br>
  `;
}

// Assignment Function
let attempts = 3;
function createUser() {
  if (attempts <= 0) {
    alert("Registration disabled. No attempts left.");
    return;
  }

  let fullname = document.getElementById("fullname").value.trim();
  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;

  if (!fullname || !username || !email || !password || !confirmPassword) {
    handleFailure("Please fill in all fields!");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    handleFailure("Invalid email address!");
    return;
  }

  if (password !== confirmPassword) {
    handleFailure("Passwords do not match!");
    return;
  }

  if (password.length < 4) {
    handleFailure("Password must be at least 4 characters long!");
    return;
  }

  alert("User account created successfully! Welcome, " + fullname + " 🎉");
  document.getElementById("signupForm").reset();
  attempts = 3;
}

function handleFailure(message) {
  attempts--;
  if (attempts > 0) {
    alert(message + " You have " + attempts + " attempts left.");
  } else {
    alert("No attempts left. Form disabled.");
    document.getElementById("signupForm").querySelectorAll("input").forEach(inp => inp.disabled = true);
  }
}