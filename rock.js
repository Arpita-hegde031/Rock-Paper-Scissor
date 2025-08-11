let userscore=0;
let computerscore=0;
const msg=document.querySelector("#msg");
const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#Computer-score");

const choices=document.querySelectorAll(".choice");

const gencompchoice=()=>{
    //rock,paper,scissor
    let options=["rock","paper","scissors"];
   const randidx= Math.floor(Math.random()*3);
   return options[randidx];


};
const showwinner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        console.log("you win.");
        userscore++;
        userscorepara.innerText=userscore;
        msg.innerText="you win";
        console.log(msg.innerText);
        msg.style.backgroundColor="green"    
    }
        else{
        console.log("you lose.");
        computerscore++;
        compscorepara.innerText=computerscore;
        msg.innerText="you lose";
        console.log(msg.innerText);
         msg.style.backgroundColor="red"   
    }
};

const drawgame =() =>{
console.log("game was draw")
msg.innerText="Game was draw, play again";
console.log(msg.innerText);
 msg.style.backgroundColor="purple"   
};

const playgame= (userchoice)=>{
    
    //generate computer choice
    const compchoice=gencompchoice();
    console.log(compchoice,"is computer choice");


    if(userchoice===compchoice){
        //draw game
      drawgame();
    }
    else{
        let userwin=true;
        if(userchoice==="rock"){
           userwin= compchoice==="paper" ? false:true;
        }else if(userchoice==="paper"){
            userwin=compchoice==="scissors" ? false:true;
        }else{
          userwin=compchoice==="rock" ? false:true;
        }
        showwinner(userwin,userchoice,compchoice);
    }

}

choices.forEach( (choice) => {
     console.log(choice);
    choice.addEventListener("click", () => {
        const userchoice=choice.getAttribute("id");
      console.log(userchoice," is your choice"); 
      playgame(userchoice);
    });

});