// Typing effect
const text = "Web Developer • Game Developer • Creator";
const typing = document.getElementById("typing");

let i = 0;

function type(){
if(i < text.length){
typing.textContent += text.charAt(i);
i++;
setTimeout(type,70);
}
}

type();


// Scroll reveal
const reveals = document.querySelectorAll(".reveal");

function reveal(){
reveals.forEach(el=>{
const top = el.getBoundingClientRect().top;
if(top < window.innerHeight - 100){
el.classList.add("active");
}
});
}

window.addEventListener("scroll",reveal);
reveal();


// Back to top
const btn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{
btn.style.display = window.scrollY > 400 ? "block" : "none";
});

btn.onclick = ()=>{
window.scrollTo({top:0,behavior:"smooth"});
};