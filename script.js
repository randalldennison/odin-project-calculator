function add(num1, num2){
    return num1 + num2;
}

function subtract(num1, num2){
    return num1 - num2;
}

function multiply(num1, num2){
    return num1 * num2;
}

let divZero = "We cannot divide by zero!";
function divide(num1, num2){
    if(num2 === 0){
        return divZero;
    } else{
        return num1 / num2;
    }
}


let num1 = 0;
let num2 = 0;
let operator = "";

function operate(operator, num1, num2){
    if(operator === "+"){
        return add(num1, num2);
    } else if( operator === "—"){
        return subtract(num1, num2);
    } else if( operator === "X") {
        return multiply(num1, num2);
    } else if( operator === "/") {
        return divide(num1, num2);
    }
}

const textBox = document.querySelector(".text-box");

const numButtons = document.querySelectorAll(".num").forEach(numButton =>{
    numButton.addEventListener("click", (e) =>{
        inputNumber(e.currentTarget.textContent)
    });
});

const opButtons = document.querySelectorAll(".operator").forEach(opButton =>{
    opButton.addEventListener("click", (e) => {
        inputOperator(e.currentTarget.textContent);
    });
});

const equalButton = document.querySelector(".equal");
equalButton.addEventListener("click", e =>{
    equal();
});

const allClearButton = document.querySelector(".all-clear");
allClearButton.addEventListener("click", e =>{
    allClear();
});

const clearButton = document.querySelector(".clear");
clearButton.addEventListener("click", e =>{
    clearText();
});

const plusMinusButton = document.querySelector(".plus-minus");
plusMinusButton.addEventListener("click", e =>{
    plusMinus();
});

const decimalButton = document.querySelector(".decimal");
decimalButton.addEventListener("click", e =>{
    decimal();
});

document.addEventListener("keydown", (e)=>{
    if (e.key >= '0' && e.key <= '9'){
        inputNumber(e.key)
    } else if(e.key === "X" || e.key === "/" || e.key === "+"){
        inputOperator(e.key);
    } else if(e.key === "-"){
        plusMinus();
    } else if (e.key === "`"){
        inputOperator("—");
    } else if (e.key === "Enter"){
        equal();
    } else if (e.key === "Backspace"){
        textBox.textContent = textBox.textContent.slice(0, -1);
    }
})

function inputNumber(num){
    if(textBox.textContent === "X" || textBox.textContent === "—" || textBox.textContent === "/" || textBox.textContent === "+" || textBox.textContent === divZero){
        clearText();
    }
    textBox.textContent +=  num;
};

function inputOperator(op){
    //TODO: Check if operator already exists, if so operate
    if(operator){
        equal();
    } else{
        num1 = parseFloat(textBox.textContent);
    }
    operator = op;
    textBox.textContent = op;

}

function clearText(){
    textBox.textContent = "";
}

function equal(){
    num2 = parseFloat(textBox.textContent, 10);
    if(operator && Number.isFinite(num1) && Number.isFinite(num2)){
        textBox.textContent = operate(operator, num1, num2);
        num1 = parseFloat(textBox.textContent);
        operator = "";
    }
}

function allClear(){
    num1 = 0;
    num2 = 0;
    operator = "";
    clearText();
}

function plusMinus(){
    if(textBox.textContent[0] == "-"){
        textBox.textContent = textBox.textContent.slice(1);
    } else{
        textBox.textContent = "-" + textBox.textContent;
    }
}

function decimal(){
    if(!textBox.textContent.includes(".")){
        textBox.textContent += ".";
    }
}