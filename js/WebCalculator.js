let numbers=document.getElementsByClassName("input_boxes");
let firstNumberInputBox=numbers[0];
let secondNumberInputBox=numbers[1];
let firstNumber;
let secondNumber;

let plusButton=document.getElementById("plus_button");
let minusButton=document.getElementById("minus_button");
let multiplicationButton=document.getElementById("multiplication_button");
let divisionButton=document.getElementById("division_button");
let acButton=document.getElementById("ac_button");
let outputContainer=document.getElementById("output_container");

function add()
{
    firstNumber=firstNumberInputBox.value;
    secondNumber=secondNumberInputBox.value;
    let addedValue=Number(firstNumber)+Number(secondNumber);
    outputContainer.innerText=addedValue;
}
plusButton.addEventListener("click",add);

function subtract()
{
    firstNumber=firstNumberInputBox.value;
    secondNumber=secondNumberInputBox.value;
    let addedValue=Number(firstNumber)-Number(secondNumber);
    outputContainer.innerText=addedValue;
}
minusButton.addEventListener("click",subtract);

function multiply()
{
    firstNumber=firstNumberInputBox.value;
    secondNumber=secondNumberInputBox.value;
    let addedValue=Number(firstNumber)*Number(secondNumber);
    outputContainer.innerText=addedValue;
}
multiplicationButton.addEventListener("click",multiply);

function division()
{
    firstNumber=firstNumberInputBox.value;
    secondNumber=secondNumberInputBox.value;
    if(secondNumber!=0){
        let addedValue=Number(firstNumber)/Number(secondNumber);
        outputContainer.innerText=addedValue;
    }
    else
        outputContainer.innerText="undefined";
}
divisionButton.addEventListener("click",division);

function clearAll() {
    firstNumberInputBox.value = "";
    secondNumberInputBox.value = "";
    outputContainer.innerText = "Output";
}
acButton.addEventListener("click", clearAll);