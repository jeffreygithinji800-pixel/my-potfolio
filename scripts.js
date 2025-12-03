console.log("Day11:Javascript is running!");

const birthyear = 2008;

console.log (birthyear);

let userScore =0;
userScore = userScore +5;

console.log(userScore)

const isStudent = true;

console.log(isStudent);

function greetUser(username){
	console.log("Hello "+ username +"! Welcome back to the potfolio")
}

greetUser("Jeffrey");

function checkAccess(age){
	if (age>=16){
		console.log("Access Granted!");
	 }else{
	 	console.log("Access Denied");
	 }
	}


checkAccess(20);


let titleElement = document.getElementById("main-title");

console.log(titleElement);

let bioTitle = document.querySelector(".red")
// bioTitle.textContent ="My Contact Information";
console.log(bioTitle);

setTimeout(function(){
titleElement.textContent = "Welcome to my portfolio";
}, 5000);
function canWithdraw(amount){
   let baalance =1000;

   if (amount >=1000){
   	console.log("sorry, amount exceeds your balance.");
   }else{
   	console.log
   }	
}
const myButton = document.getElementById("welcome-btn");
console.log(myButton);

function sayWelcome(){
	console.log("Button clicked Running welcome code");
	 const mainTitle =document.getElementById("welcome-btn");
	 mainTitle.Content = "Thank you for clicking,Welcome!";
}
myButton.addEventListener("click",sayWelcome);

function changePicture () {
	profilePic = document.getElementById()

// Step 1: Select the body element and the button
const pageBody = document.getElementById("page-body");
const toggleButton = document.getElementById("theme-toggle-btn");
// Step 2: Define the action function
function toggleTheme() {
// This is the core of the dark mode feature!
pageBody.classList.toggle("dark-mode");
// Bonus: Update button text based on the current mode (optional advanced logic)
if (pageBody.classList.contains("dark-mode")) {
toggleButton.textContent = "Switch to Light Mode";
} else {
toggleButton.textContent = "Toggle Dark Mode";
}
}
// Step 3: Attach the listener
toggleButton.addEventListener("click"
, toggleTheme);