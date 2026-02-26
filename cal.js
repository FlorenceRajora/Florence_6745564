const output=document.getElementById("output")
const container=document.getElementById("buttons")

const layout=[
"AC","DEL","%","/",
"7","8","9","*",
"4","5","6","-",
"1","2","3","+",
"0",".","="
]

let exp=""

layout.forEach(v=>{
const b=document.createElement("button")
b.textContent=v

if(["+","-","*","/","%"].includes(v)) b.classList.add("operator")
if(v==="=") b.classList.add("equal")
if(v==="AC") b.classList.add("clear")

b.onclick=()=>input(v)
container.appendChild(b)
})

function input(v){
if(v==="AC"){exp="";update();return}
if(v==="DEL"){exp=exp.slice(0,-1);update();return}
if(v==="="){
try{exp=Function("return "+exp)()+""}catch{exp="Error"}
update();return
}
exp+=v
update()
}

function update(){
output.textContent=exp||"0"
}

document.addEventListener("keydown",e=>{
if(/[0-9+\-*/.%]/.test(e.key)){exp+=e.key;update()}
if(e.key==="Enter") input("=")
if(e.key==="Backspace") input("DEL")
if(e.key==="Escape") input("AC")
})