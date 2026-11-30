// ==========================================
// 1. DOM ELEMENT REFERENCES (First 3 lines)
// ==========================================
// Grab references to the HTML elements by their ID so JS can read/modify them
const nameInput = document.querySelector("#nameInput");
const greetBtn = document.querySelector("#greetBtn");
const output = document.querySelector("#output");

// ==========================================
// 2. EVENT LISTENER & DOM UPDATE
// ==========================================
// Wait for the button to be clicked, then read the input and update the page
greetBtn.addEventListener("click", () => {
  // Read the text inside the input box and strip extra whitespace
  const name = nameInput.value.trim();

  // Guard clause: exit early if the input box was empty
  if (name === "") return;

  // Display the greeting in the <p> tag and clear the input box
  output.textContent = `Hello, ${name}! Welcome to DOM manipulation.`;
  nameInput.value = "";
});