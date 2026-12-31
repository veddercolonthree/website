var normalSrc = "images/talkingWoman/womanDefault.png"
var eekSrc = "images/talkingWoman/womanTalking.png"
var defaultSpeech = "hii, these are some games that i like that i think are pretty frickin cool. im an epic gamer, so you can trust my opinions";

var scaryCounter = 0;

document.getElementById("woman").src = normalSrc;
document.getElementById("speech").innerText = defaultSpeech;

const delay = ms => new Promise(res => setTimeout(res, ms));

async function eek(){
    scaryCounter++;
    if(scaryCounter > 2){
        scaryMomentHappensNow();
    }
    talk();
    for(var i = 0; i < 3; i++){
        document.getElementById("woman").src = eekSrc;
        await delay(200);
        document.getElementById("woman").src = normalSrc;
        await delay(200);
    }
    document.getElementById("woman").src = normalSrc;
}

async function talk(){
    switch(scaryCounter){
        case 1:
            document.getElementById("speech").innerText = "don't fucking touching me >:(";
            break;
        case 2:
            document.getElementById("speech").innerText = "im warning you..,i will go beast mode";
            break;
        case 3:
            document.getElementById("speech").innerText = " ";
            break;
    }
    document.getElementById("woman").style.pointerEvents = "none";
    await delay(2000);
    document.getElementById("speech").innerText = defaultSpeech;
    console.log(defaultSpeech);
    document.getElementById("woman").style.pointerEvents = "auto";
}

async function scaryMomentHappensNow(){
    scaryCounter = 0;
    document.getElementById("games").style.padding = "0px";
    document.getElementById("scary").style.visibility = "visible";
    //give luigi time to load
    await delay(50);
    alert("scary sound effect");
    await delay(750);
    document.getElementById("scary").style.visibility = "hidden";
    document.getElementById("games").style.padding = "20px";
}