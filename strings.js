//const form = document.getElementById("signupForm");
//const errormsg = document.getElementById("error");

function checkFullName() 
{
    //Combines first and last name.
    // Display error message.
  let first = document.getElementById("firstName").value;
  let last = document.getElementById("lastName").value;
  let fullName = first + " " + last;
  let error = document.getElementById("error");
  //Makes it to where error is displayed if more than 20 characters.
  if (fullName.length > 20) {
    error.textContent = "Can't add anymore text bro!!";
  } else {
    error.textContent = "";
  }
  //Character limit.
  let charCount = document.getElementById("charCount");
  if (charCount) {
    charCount.textContent = fullName.length + " / 20";
  }
}

document.getElementById("firstName").addEventListener("keyup", checkFullName);
document.getElementById("lastName").addEventListener("keyup", checkFullName);

let palindromeForm = document.getElementById("palindromeForm");
let userInput = document.getElementById("userInput");
let palindromeMessage = document.getElementById("palindromeMessage");
let resetBtn = document.getElementById("resetBtn");

//makes lowercase and removes spaces.
function isPalindrome(text) 
{
  let lowerText = text.toLowerCase();
  let textWithoutSpaces = "";
  for (let i = 0; i < lowerText.length; i++) {
    if (lowerText[i] !== " ") {
      textWithoutSpaces = textWithoutSpaces + lowerText[i];
    }
  }
  //Checking if palindrome.
  let reversedText = "";
  for (let i = textWithoutSpaces.length - 1; i >= 0; i--) {
    reversedText = reversedText + textWithoutSpaces[i];
  }
  return textWithoutSpaces === reversedText;
}
 //Event handler.
 palindromeForm.onsubmit = function(event) 
 {
  event.preventDefault();
  let text = userInput.value;
   if (isPalindrome(text)) {
     palindromeMessage.innerHTML = '"' + text + '" is a palindrome.';
   } else {
     palindromeMessage.innerHTML = '"' + text + '" is not a palindrome.';
   }
 }
    //clears message.
  resetBtn.onclick = function() 
  {
   
   userInput.value = "";
   palindromeMessage.innerHTML = "";
  
  }