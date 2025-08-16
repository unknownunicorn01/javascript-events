let head=document.querySelector(".heading");
let red=document.querySelector(".red");
let blue=document.querySelector(".blue");
let green=document.querySelector(".green");
let yellow=document.querySelector(".yellow");
let orange=document.querySelector(".orange");

let div1=document.body.children[1];
console.log(div1);

red.addEventListener("mouseover",()=>{
  document.body.style.backgroundColor="red";
});
green.addEventListener("mouseover",()=>{
  document.body.style.backgroundColor="green";
});
blue.addEventListener("mouseover",()=>{
  document.body.style.backgroundColor="blue";
});
yellow.addEventListener("mouseover",()=>{
  document.body.style.backgroundColor="yellow";
});
orange.addEventListener("mouseover",()=>{
  document.body.style.backgroundColor="orange";
});

red.addEventListener("mouseout", () => {
  document.body.style.backgroundColor = "white";
});
blue.addEventListener("mouseout", () => {
  document.body.style.backgroundColor = "white";
});
green.addEventListener("mouseout", () => {
  document.body.style.backgroundColor = "white";
});
yellow.addEventListener("mouseout", () => {
  document.body.style.backgroundColor = "white";
});
orange.addEventListener("mouseout", () => {
  document.body.style.backgroundColor = "white";
});