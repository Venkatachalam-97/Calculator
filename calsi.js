let input = document.getElementById("input_field")

function access(eachValue){
     input.value+=eachValue
}

function clearAll(){
    input.value=""
}

function clearOneByOne(){
    input.value=input.value.slice(0,input.value.length-1)
}

function ArithmeticOperation(){
    input.value=eval(input.value)
}