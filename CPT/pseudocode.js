// Since the program is in its development stages, the below tasks are only for the calculator buttons that are on the webpage. As the program becomes more complex, it will be changed to account for the user possibly interacting with the calculator using a keyboard instead of manually clicking.

// Pseudocode for Task 1: Recording and Displaying The Numbers That The User Inputs By Pressing Buttons

    // Create a variable that targets the display area of the calculator
    // Create a variable that represents what will be displayed in the calculator/display area
    // Create an array that contains the numbers the user creates digit by digit and the operators the user presses after each number
    // Create variables that target the buttons on the calculator that represent the numbers 0-9
    // Create an event listener for each number button using the variables created for them
    // Create a variable that represents the actual number the user is inputting digit by digit and set it to 0
    // Create a counter variable and set it to 0 - this will be used in adding digits to the number the user is inputting digit by digit
    // For each number's event listener, create the respective function - the purpose of the function is to display the number inputted in its respective digit place for the overall number

    // DISPLAY NUMBER FUNCTION - This function will be created for each number (0-9)

        // Add (the number that was pressed multiplied by 10 ^ the value of counter variable) to the current value of the variable representing the actual number the user is inputting in the calculator
        // Add this number to the variable representing what will be displayed in the display area (via concatenation)
        // Target the display area of the calculator using the respective variable and set its innerHTML/innerText equal to the variable representing what will be displayed in the display area
        // Add 1 to the counter variable

// Pseudocode for Task 2: Recording and Displaying The Operators The User Inputs By Pressing Buttons

    // Since the program is in its development stages, the only operators of the calculator will be addition, subtraction, multiplication, and division. More operators will be added as the program becomes more complex.

    // Create a variable for each operator by targetting the respective operator button
    // Create an event listener for each operator button using the operator variables
    // For each operator's event listener, create the respective function - the purpose of the function is to display the operator pressed after inputting a number

    // DISPLAY OPERATOR FUNCTION

        // this function will currently be created for the addition, subtraction, multiplication, and division operators

        // Send the value of the variable representing the actual number the user is creating into the array
        // Set the value of the variable representing the actual number the user is creating to 0
        // Set the counter variable used in adding digits to 0
        // Send a string of the operator the user pressed into the array
        // Add a string of the operator pressed to the variable representing what will be displayed in the display area via concatenation
        // Target the display area of the calculator using the respective variable and set its innerHTML/ innerText equal to the variable representing what will be displayed in the display area

// Pseudocode for Task 3: Calculating and Displaying The Answer

    // The pseudocode and flowchart for this task are not finished. Complex factors such as following the rules of BEDMAS have to considered and I have yet to determine a way to abide by them. Thus, the below function so far only displays the answer.

    // Create a variable that represents the answer to the user's mathematical expression
    // Create a variable that targets the equal sign button
    // Create an event listener for the equal sign button using the variable that targets it
    // Create the function that is called when the equal sign button is pressed - the purpose of this function is to calculate the user's inputted mathematical expression and display its answer

    // FUNCTION FOR CALCULATING AND DISPLAYING ANSWER - Currently not done, work in progress

        // Go through the contents of the array using a for loop
        // Distinguish between operators and numbers by using IF statements
        // Create IF statements to abide by BEDMAS rules
        // ----- apply operators to numbers in order of BEDMAS, do other calculations, etc. and set the final number equal to the variable representing the answer ----
        // Set the variable representing what will be displayed in the display area equal to the variable representing the answer
        // Target the display area of the calculator using the respective variable and set its innerHTML/innerText equal to the variable representing what will be displayed in the display area