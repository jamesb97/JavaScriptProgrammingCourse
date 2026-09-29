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
  userInput.value = "";
  let userText = userInput.value;
  let testWords = testText.split(" ");
  let userWords = userText.split(" ");
  let correctWords = 0;
  for (let i = 0; i < testWords.length; i++) {
    if (testWords[i] === userWords[i]) {
      correctWords++;
    }
  }
  let accuracy = (correctWords / testWords.length) * 100;
  output.innerHTML = `Accuracy: ${accuracy}%`;
}

startTest();
