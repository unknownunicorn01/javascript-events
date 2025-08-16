let para=document.createElement("div");
para.innerText="Create a button which change the theme dark on click and again light when click again";
let body = document.querySelector("body");
body.prepend(para);

let para2= document.querySelector(".hii");
para2.style.backgroundColor="lightblue";
console.log("hellow wolrd");

let btn=document.createElement("button");
btn.innerText="Change Theme";
btn.style.backgroundColor="red";
btn.style.color="white";
let placeBtn = document.querySelector("body");
placeBtn.prepend(btn);

let mode="light";

btn.addEventListener("click", ()=>{

if(mode==="dark"){
  document.body.style.backgroundColor="white";
      document.body.style.color="black";
      para3.style.color="black";
  mode="light";
}
else if(mode==="light"){
  document.body.style.backgroundColor="black";
  document.body.style.color="white";
  para3.style.color="lightblue";
  mode="dark"
}
  
});

let para3=document.createElement("div");
para3.innerText="this is another paragraph, for testing";
let newpara=document.querySelector("body");

newpara.append(para3);