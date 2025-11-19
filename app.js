// function calculator (a,b, operator){
//     if (operator === "+") return a+b;
//     if (operator === "-") return a-b;
//     if (operator === "*") return a*b;
//     if (operator === "/") return b!== 0 ? a/b :"Error : Division by Zero";
//     return"invalid operator";
// }

// console.log(calculator(10 ,5,"+"));
// console.log(calculator(10 ,5,"-"));
// console.log(calculator(10 ,5,"*"));
// console.log(calculator(10 ,5,"/"));



// Grade Calculator==
// function gradeCalculator(score){
// if (score>= 90){
//     return"A";
// }else if(score>=80){
// return"B";
// }else if(score>= 70){
// return"C";
// }else if(score>=60){
// return"D";
// }else{
//     return"F"
// }
// }

// console.log(gradeCalculator());




// PRACTICE ON CALCULATOR BUILDING BEFORE IMPLEMENTING MAIN SITE FOR CALCULATIONS====


// TO ADD VALUE TO OUR DISPLAY FUNCTION==
function appendToDisplay(value){
    document.getElementById("display").value += value;
}

// TO CLEAR THE ENTIRE DISPLAY==
function clearDisplay(){
    document.getElementById("display").value = "";
}

// TO DELETE LAST ENTERED CHARACTER:
function deleteLast(){
    let display = document.getElementById("display").value;
    document.getElementById("display").value =display.slice(0, -1);
}

// TO CALCULATE THE EXPRESSION==
function calculate(){
    try{
        let result = eval(document.getElementById("display").value); document.getElementById("display").value =result;
    } catch(error){
        alert("Invalid Expression")
    }
}