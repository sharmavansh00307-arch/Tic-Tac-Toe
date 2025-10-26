let boxes=document.querySelectorAll(".box");
let msgbox=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let newgame=document.querySelector("#new-btn");
let reset=document.querySelector("#reset-btn");

let turn0=true;

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
 const resetgame=()=>{
    turn0=true;
    enableboxes();
    msgbox.classList.add("hide");
 }

const enableboxes=()=>{
    for(let box of boxes){
        box.innerText="";
        box.disabled=false;
    }
};

const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};




boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn0){
            box.innerText="0"
            turn0=false;
        }else{
            box.innerText="X"
            turn0=true;
        }
        box.disabled=true;
        checkWinner();
        
    })
});

const showWinner=(winner)=>{
    msg.innerText=`Congratulations Winner Is ${winner}`
    msgbox.classList.remove("hide");
};

const checkWinner=()=>{
    for(let pattern of winPatterns){
            let pos1val=boxes[pattern[0]].innerText;
            let pos2val=boxes[pattern[1]].innerText;
            let pos3val=boxes[pattern[2]].innerText;
            if(pos1val !="" && pos2val !="" && pos3val !=""){
                if(pos1val===pos2val && pos2val===pos3val){
                    showWinner(pos1val);
                    disableboxes();
                 }            
               }
            }
        };
    

newgame.addEventListener("click",resetgame); 
reset.addEventListener("click",resetgame);    

