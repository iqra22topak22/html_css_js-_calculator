let display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    // Safe calculation without eval
    let result = Function('"use strict"; return (' + display.value + ')')();
    display.value = result;
  } catch {
    display.value = "Error";
  }
}


let doc = document.getElementById("display")

function dis(value){
  display.value += value;
}

function clear(){
  display.value = ""
} 

function calculator(){
  try{
    let result = Function ('"user strict" ; return (' +display.value +')')();
  }catch{
    display.value =  "error"
  }
}