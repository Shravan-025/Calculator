import { evaluate } from 'mathjs';

let isdigit = function(char){
  return "1234567890".includes(char);
}
let isOperator = function(char){
  return "+-/*".includes(char);
}

let currentNumberHasDot = function(exp) {
  let lastOperator = -1;

  for (let i = exp.length - 1; i >= 0; i--) {
    if ("+-/*".includes(exp[i])) {
      lastOperator = i;
      break;
    }
  }

  return exp.slice(lastOperator + 1).includes(".");
}
//function to check the expression is valid
let isValid =  function(exp){
  if("+-/*".includes(exp.at(-1))){
    return false;
  }
  else if(/[+\-*/]/.test(exp)){
    return true;
  }
}

//Function To calculate
export function calculate(exp){
  if(isValid(exp)){
    let result = evaluate(exp);
    return result;
  }
  else return;
}

//Function to display expression
export default function equation_maker(exp,char){
  let lastdigit = (exp.length>1)?exp.at(-1):0;
  if(char == "CE"){
    exp = "0";
  }
  else if(char == "X"){
    exp = exp.length > 1 ? exp.slice(0,-1) : "0";
  }
  else if(exp=="0"){
    if(isdigit(char))exp=char;
    else exp+=char;
  }
  else if(isdigit(char)){
    exp+=char;
  }
  else if(isOperator(char)){
    if(isdigit(lastdigit)) exp+=char;
    else exp = exp.slice(0,-1) + char;
  }
  else if(char=="."){
     if (currentNumberHasDot(exp))
        return exp;
      if (isOperator(lastdigit))
        exp += "0.";
      else
        exp += ".";
  }
  return exp;
}

