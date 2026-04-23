const player = document.getElementById("goku");
const bot = [document.getElementById("sonic"), document.getElementById("sasuke"), document.getElementById("looser")]
const cenario = document.getElementById("cenario")
const winner=document.getElementById("winner")
const dance = document.getElementsByClassName("vicDance")
const nome= document.getElementById("nome")
const start= document.getElementById("go")
const restart= document.getElementById("re0")
const widthCen = cenario.offsetWidth;
const background = new Audio ("audio/background.mp3")
const run =[new Audio ("audio/runo.m4a"), new Audio ("audio/runa.m4a")]
const gokuwin = new Audio ("audio/gokuwin.mp3")
const sonicwin = new Audio ("audio/sonicwin.mp3")

// const distotal = window.innerWidth;
// const dist = distotal/20;
const widthRunner = [player.offsetWidth, bot[0].offsetWidth, bot[1].offsetWidth, bot[2].offsetWidth]
let win
const count = document.getElementById('count')

let posicao= [0,0,0,0];
let direcao =[0,0];
let velocidade = [20,15,13.5,10];


    

    function inClick(event){
        if (event.key === " "){
            direcao[0]=1;
            direcao[1]=1;
            
            player.style.backgroundImage = "url(imgs/gokugo.gif)";
            bot[0].style.backgroundImage = "url(imgs/sonicgo.gif)"
            bot[1].style.backgroundImage = "url(imgs/sasukego.gif)"
            bot[2].style.backgroundImage = "url(imgs/looser.gif)"
            background.volume=0
            run[0].play()
            run[1].play()
        }

    }

    function outClick(event){
        if (event.key === " "){
            direcao[0]= 0;
            player.style.backgroundImage = "url(imgs/gokustop.gif)";
        }
    }

    function Moves(event){
        posicao[0] += direcao[0] * velocidade[0];
        player.style.left = posicao[0] + "px";

        posicao[1] += direcao[1] * velocidade[1];
        bot[0].style.left = posicao[1] + "px";

        posicao[2] += direcao[1] * velocidade[2];
        bot[1].style.left = posicao[2] + "px";

        posicao[3] += direcao[1] * velocidade[3];
        bot[2].style.left = posicao[3] + "px";
        
        if (posicao[0]<0) {
            posicao[0]=0;
            
        } else if (posicao[0] + widthRunner[0] > widthCen) {
            posicao[0] = widthCen + widthRunner[0]
            nome.style.color ="orange"
            nome.style.fontFamily="Goku-Sans"
            nome.textContent = "Goku Wins!"
            nome.style.fontSize = 150 + "px"
            background.volume=0
            run[0].volume = 0
            run[1].volume = 0
            gokuwin.loop = true
            gokuwin.play()
            winner.style.backgroundImage = "url(imgs/gokustop.gif)"
            restart.style.display="flex"
            win=true
        } else{
            win=false;
        }
        
        if (win===false){
            if (posicao[1]<0) {
            posicao[1]=0;
            
        } else if (posicao[1] + widthRunner[1] > widthCen) {
            posicao[1] = widthCen + widthRunner[1]
            nome.style.color ="yellow"
            nome.style.fontFamily="Sonic-Sans"
            nome.textContent = "Sonic Wins!"
            nome.style.fontSize = 150 + "px"
            background.volume=0
            run[0].volume = 0
            run[1].volume = 0
            sonicwin.loop = true
            sonicwin.play();
            winner.style.backgroundImage = "url(imgs/sonicwins.gif)"
            posicao[0]=0
            player.style.display ="none"
            restart.style.display="flex"
        
        }
        }
        
        
        if (posicao[2]<0) {
            posicao[2]=0;
            
        } else if (posicao[2] + widthRunner[2] > widthCen) {
            posicao[2] = widthCen + widthRunner[2]
        }
       
        if (posicao[3]<0) {
            posicao[3]=0;
            
        } else if (posicao[3] + widthRunner[3] > widthCen) {
            posicao[3] = widthCen + widthRunner[3]
        }
        
    }
        
    // start.addEventListener("click", function(){
        document.addEventListener("keypress", inClick);
        document.addEventListener("keyup", outClick);
        setInterval(Moves, 40);

    // })
           
    window.addEventListener("DOMContentLoaded", function(){
        background.loop=true
        background.play()
    })
         



