var input = document.querySelector(".input")
function numop(elementvalue){
  input.value = input.value+elementvalue
}
function c(){
    input.value = ""
}
function del(){
    input.value = input.value.slice(0,input.value.length - 1)
}
function ans(){
    input.value = eval(input.value)
}