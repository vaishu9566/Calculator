// Append number/operator to input
function appendValue(val) {
  document.getElementById("result").value += val;
}

// Clear the screen
function clearScreen() {
  document.getElementById("result").value = "";
}

// Square function
function square() {
  let x = document.getElementById("result").value;
  if (x !== "") {
    document.getElementById("result").value = Math.pow(Number(x), 2);
  }
}

// Calculate the expression
function calculate() {
  try {
    let exp = document.getElementById("result").value;
    document.getElementById("result").value = eval(exp); // simple eval for arithmetic
  } catch (err) {
    document.getElementById("result").value = "Error";
  }
}
