let testText = "The quick brown fox jumps over the lazy dog.";
let userInput = document.getElementById("userInput");
let inputText = document.getElementById("inputText");
let output = document.getElementById("output");

inputText.value = testText;

function startTest() {
  userInput.disabled = false;
  userInput.focus();
}

function endTest() {
  userInput.disabled = true;
  let userTypedText = userInput.value;
  let textLength = userTypedText.length;
  let testWords = testText.split(" ");
  let userWords = userTypedText.split(" ");
  let correctWords = 0;
  for (let i = 0; i < testWords.length; i++) {
    if (testWords[i] === userWords[i]) {
      correctWords++;
    }
  }
  let accuracy = (correctWords / testWords.length) * 100;
  output.innerHTML =
    `Accuracy: ${accuracy}%<br>Total Text Length: ${textLength} characters`;
}

startTest();
