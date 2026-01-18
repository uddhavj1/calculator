// The querySelector method is used below to set the variable display to be equal to the display box of the calculator. This is done so that the display variable is called, instead of the code that targets the display box, whenever the display box needs to targeted.

var display = document.querySelector("#display");

// The function below is called using the onclick attribute in the number and operator button elements shown in the HTML file. The onclick attribute allows us to call a function when we click the HTML element that contains this attribute (the buttons in this case). Additionally, we can call the function with a parameter. As shown in the HTML file, the value parameter that we send in the function is the button that is clicked (represented in the form of a string).

function displayValue(value) {

    // To actively display what buttons are clicked, we target the innerHTML of the display box, which is represented by the display variable, and then set it equal to the current innerHTML plus the button in string form. We do this due to the nature of the eval() function, which will be explained later. To prevent the user from inputting numbers or operators when start or error messages are displayed, if statements are used: If the innerHTML of the display box is equal to the start or error messages, the innerHTML will continue to be those messages. There is no other code in the function except the if statement for the expression's character limit, so the user is stuck with these messages until they press the Clear (C) button. Otherwise (else) the innerHTML is the current innerHTML plus the button selected.

    if (display.innerHTML == "Please select Clear to start!") {
        display.innerHTML = "Please select Clear to start!";

    } else if (display.innerHTML == "Error: Result was not a number.") {
        display.innerHTML = "Error: Result was not a number.";

    } else if (display.innerHTML == "undefined") {
        display.innerHTML = "undefined";

    } else {
        display.innerHTML += value;
    }

    // To prevent the expression from overflowing in the display box, we can set a limit on the number of characters in the display box by using the length method. In this case, the character limit is 32. If the character limit is exceeded, an error message is shown in the display box by targetting the innerHTML of the display box.

    if (display.innerHTML.length > 32) {
        display.innerHTML = "Error: Expression exceeds character limit."
    }

}

// Using the onclick attribute of the '=' sign button in HTML, the below function that computes the user's expression is called.

function calculate() {

    // The user can easily make an error when entering their expression in the calculation (ex. two consecutive operators, multiple decimal points, etc.). To address this issue, a try and catch statement is used, where the try statement is the code to compute the user's expression, and if it is erroneous, the catch statement is run, in which the display box displays an error message.

    try {
        // The eval() function is a built-in Javascript function whose parameter/argument is in the form of a string. The function converts the string into a readable script (Javascript expression or statement), depending on what the string is, and then evaluates the expression or statement. This is useful in this situation as the innerHTML of the display box, which is the user's mathematical expression in the form of a string, can be evaluated using this function. We can then store the result in a variable (result) and then set the innerHTML of the display box to the value of this variable to display the result to the user. However, for instances where the result is undefined (ex. 5 / 0 = undefined), the eval() function computes the number Infinity, and since this is not an error, Infinity is displayed. To prevent this from occuring, the correct answer of undefined is displayed using an if statement, where "undefined" is displayed in the display box if the variable result is equal to Infinity.

        var result = eval(display.innerHTML);

        if (result == Infinity) {
            display.innerHTML = "undefined";
        } else {
            display.innerHTML = result; 
        }

    }
    catch {

        // If the user selects the equal sign button when the messages "Please select Clear to start!" or "Error: Expression exceeds character limit" are displayed, the catch statement is triggered. To prevent the "Error: Result was not a number" message from being displayed in these cases, if statements are used, where if the innerHTML of the display box is one of these messages, they will continue to be that message. Otherwise (else), the general error message will be displayed. This way, the user is stuck with those messages unless they select the Clear (C) button.
        
        if (display.innerHTML == "Please select Clear to start!") {
            display.innerHTML = "Please select Clear to start!";
    
        } else if (display.innerHTML == "Error: Expression exceeds character limit.") {
            display.innerHTML = "Error: Expression exceeds character limit.";

        } else {
            display.innerHTML = "Error: Result was not a number.";

        }
    }
}

// The below function is triggered using the onclick attribute of the clear button (C) as shown in the HTML code. The purpose of the function is to allow the user to clear the display box when needed. This is done by setting the innerHTML of the display box to a string value of nothing (blank).

function clearDisplay() {
    display.innerHTML = "";
}