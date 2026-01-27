let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;

let btns=["green","yellow","red","purple"];

let h2=document.querySelector('h2');

document.addEventListener("keydown",function(event){
    if(started==false){
        started=true;
    }

    levelup();  
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove('flash');
    },500); 
}
function btnUserFlash(btn){
    btn.classList.add("user-flash");
    setTimeout(function(){
        btn.classList.remove('user-flash');
    },250); 
}

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;

    let randIndex=Math.floor(Math.random()*4);
    let randColor=btns[randIndex];
    let randBtn=document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    gameFlash(randBtn); 

}

function checkAns(idx){
    if(userSeq[idx]==gameSeq[idx]){
     if(userSeq.length==gameSeq.length){
    setTimeout(levelup(),1000);
     }
    }else{
        h2.innerHTML=`game Over! your score was <b>${level}</b> By `;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        resizeTo();
    }
}

function btnPress(){
    let btn=this;
    btnUserFlash(btn); 

    userColor=btn.getAttribute('id');
    userSeq.push(userColor);
    console.log(userSeq);

    checkAns(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");

for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}