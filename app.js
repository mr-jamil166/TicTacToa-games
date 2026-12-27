let boxes= document.querySelectorAll(".but");
 //let game=document.querySelector(".Game");
// let cla=document.querySelector(".container");
let button=document.querySelector("#reset");
let msg=document.querySelector("#msg");
let containermsg = document.querySelector(".container-msg");
let newbutton=document.querySelector("#newgame");
let turn0=true;

boxes.forEach((but) => {
    but.addEventListener("click",() => {
    
        if(turn0===true){
            but.innerText="0";
            but.classList.add("o-color");
           // but.style.color="red"; 
            turn0=false;
        }
        else{
            but.innerText="X";
           but.classList.add("X-color");
           // but.style.color="blue";
            turn0=true;
        }
        but.disabled=true;
         checkWinner();
    });
});

const windisable = () => {
for(let box of boxes){
    box.disabled=true;
}
};

const enable=()=>{
    for(let box of boxes){
    box.disabled=false;
    box.innerText="";
      box.classList.remove("o-color");
     box.classList.remove("X-color");
    }
    
}

 const showWinner=(winner)=>{
msg.innerText=`Congratulations,winner is ${winner}`;
containermsg.classList.remove("hide");
}

const winpattern=[[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6],
];

const checkWinner=()=>{
for(let pattern of winpattern){

       let pos1val= boxes[pattern[0]].innerText;
       let pos2val=  boxes[pattern[1]].innerText;
       let pos3val= boxes[pattern[2]].innerText;

       if(pos1val!="" && pos2val!="" && pos3val!=""){
        if(pos1val===pos2val && pos2val===pos3val){
            console.log("Winner!",pos2val);
           windisable();
           showWinner(pos2val);
        }
       }
}
 
}
const resetGame=()=>{
    turn0=true;
    enable();
    containermsg.classList.add("hide");
}
button.addEventListener("click",resetGame);
const newGame=()=>{
    turn0=true;
    enable();
    containermsg.classList.add("hide");
}
newbutton.addEventListener("click",newGame);