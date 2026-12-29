var normalSrc = "images/talkingWoman/womanDefault.png"
var eekSrc = "images/talkingWoman/womanTalking.png"

document.getElementById("woman").src = normalSrc;

async function eek(){
    const delay = ms => new Promise(res => setTimeout(res, ms));
    for(var i = 0; i < 3; i++){
        document.getElementById("woman").src = eekSrc;
        await delay(200);
        document.getElementById("woman").src = normalSrc;
        await delay(200);
    }
    document.getElementById("woman").src = normalSrc;
}