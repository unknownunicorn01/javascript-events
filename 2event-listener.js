let nodBut1=document.querySelector(".but1");
nodBut1.style.backgroundColor="red";

nodBut1.addEventListener("click", ()=>{
  console.log("hellow, button one was clicked");
});

let nodBut2= document.querySelector(".but2");
nodBut2.style.backgroundColor="lightBlue";

nodBut2.addEventListener("dblclick",()=>{
  console.log("button was clicked 2 times");
  alert("you clicked this button 2 times");
});