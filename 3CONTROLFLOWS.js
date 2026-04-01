// CONTROLFLOW - how to make decision and respect in code
//IF STATEMENT - it rruns code only if condition is true
let age = 18
if(age >= 18) {
    console.log("You are an adult");
}

// IF---ELSE--- two paths
let score = 40
if (score >=50) {
    console.log("You passed");
} else {
    console.log("You failed");
}

//IF--ELSEF IF--ELSE- multiple conditions
let grade = 75
if (grade >= 90) {
    console.log("A");
} else if (grade >= 80) {
    console.log("B");
} else if (grade >= 70) {
    console.log("C");
} else if (grade >= 60) {
    console.log("d");
} else {
    console.log("F");
}

//COMPARISON OPERATOERS
//== equal(loose, ignore type) 5 == "5" -> true
// === equal(strict, checks type) 5 === "5" -> false
// != not equal(loose)
// !== not equal(strict)
// > greater than
// < less than
// >= greater or equal
// <= less or equal
  console.log(5!=  "5") // true(loose)
  console.log(5 !== "5") // false(strict)- always use this one!

  //LOGICAL OPERATORS
  //&& AND - both must be true
  //|| OR - at least one must be true
  //! NOT - flips true to false
  let userAge = 25;
  let hasID = true;
  if (userAge >= 18 && hasID){
    console.log("Access granted"); // both true
  }
  if (userAge >= 18 && hasID); {
    console.log("Access denied");
  }

  // TERNARY OPERATOR- short if/else in one time 
  // condition ? value If True:value If False.

  let num = 7;
  let type = num % 2 === 0 ? "even": "odd"
  console.log(type); // "odd"
  let canDrive = age >= 18 ? "Yes":"No"
  console.log(canDrive); // "Yes"

  // SWITCH STATEMENT- checks one value against many cases
  let day = "Monday";
  switch(day) {
    console.log("start of the week");
    break;
    case "Friday"
       console.log("Almost weekend");
       break;
       case "Saturday";
       case "Sunday";
       console.log("Weekend");
       break;
     default;
     console.log("Regular day");
     //break stops it from running the next cases
     //defualt runs if case matches.


       

  