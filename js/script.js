console.log('Lets Write Javascript');
let songs;
let currfolder;
let sidebarSongs = [];
function sectomin(sec){
    if(isNaN(sec) || sec<0){
        return "00:00";
    }
    const minutes= Math.floor(sec/60)
const remainseconds=Math.floor(sec % 60);

const formattedminutes=String(minutes).padStart(2,'0');
const formattedseconds=String(remainseconds).padStart(2,'0');

return `${formattedminutes}:${formattedseconds}`;
}

let currentsong = new Audio();

async function main(folder) {
    currfolder = folder;

    let a = await fetch(`/${folder}/`);
    let response = await a.text();

    let div = document.createElement("div");
    div.innerHTML = response;

    let as = div.getElementsByTagName("a");
    let songs = [];

    for (let index = 0; index < as.length; index++) {
        const element = as[index];

        let url = new URL(element.href);
        let filename = url.pathname.split("/").pop();

        if (filename.toLowerCase().endsWith(".mp3")) {
            songs.push(decodeURIComponent(filename));
        }
    }
    return songs;
}
    const playmusic = (track,pause=false)=>{
        currentsong.src = `/${currfolder}/`+track
         if(!pause){
            currentsong.play()
            play.src="img/pause.svg"
        }
        document.querySelector(".songinfo").innerHTML=decodeURI(track)
        document.querySelector(".songtime").innerHTML="00:00/00:00"
    }
    
    async function displayalbums(){
    let a = await fetch(`/songs/`);
    let response = await a.text()  
    let div = document.createElement("div")
    div.innerHTML=response
    let anchors=div.getElementsByTagName("a")
    let array=Array.from(anchors)
for (let index = 0; index < array.length; index++) {
    const e = array[index];

let url = new URL(e.href);
let parts = url.pathname.split("/").filter(Boolean);
if (parts.length === 2 && parts[0] === "songs") {
    let folder = decodeURIComponent(parts[1]);
    let a = await fetch(`/songs/${encodeURIComponent(folder)}/info.json`);
    let response = await a.json();
    // Your card code here
    let card=document.querySelector(".cardcontainer")
    card.innerHTML=card.innerHTML+`<div data-folder="${folder}" class="card ">
                    <div class="play">  
<img class="playbutton" src="img/playlist.svg" alt="">
</div>
<img id="cardimg" src="/songs/${folder}/cover.jpg" alt="">
<h2>${response.title}</h2>
<p>${response.description}</p>
</div>`
}
}
Array.from(document.getElementsByClassName("card")).forEach(e=>{
    e.addEventListener("click",async item=>{
        console.log('fetch songs');
        songs =await main(`songs/${item.currentTarget.dataset.folder}`)       
    })
})
}

async function getsong() {
    // get list of Songs
    songs = await main("songs/zcs")
    sidebarSongs=[...songs]
    playmusic(songs[0],true)
    let songul=  document.querySelector(".songlist").getElementsByTagName("ul")[0]
    songul.innerHTML=""
    for (const song of songs) {
        songul.innerHTML=songul.innerHTML +
        `<li> <img class="invert" src="img/music.svg" alt="">
        <div class="info">
        <div>${song.replaceAll("%20"," ")} </div>
        <div>Ayaan</div>
        </div>
        <div class="playnow">
        <span>Play Now</span>
        <img id="leftplay" class="invert" src="img/play.svg" alt="">
            </div> 
            </li>`;  
    }

displayalbums()


Array.from(document.querySelector(".songlist")
.getElementsByTagName("li")).forEach((e, index) => {
    e.addEventListener("click", () => {
        songs = sidebarSongs;
        currfolder = "songs/zcs";
        playmusic(songs[index]);
    });
});

play.addEventListener("click",()=>{
    if(currentsong.paused){
        currentsong.play()
        play.src="img/pause.svg"
    }
    else{
        currentsong.pause()
        play.src="img/play.svg"
    }
    
})
// listen for time update
currentsong.addEventListener("timeupdate",()=>{
    document.querySelector(".songtime").innerHTML=
    `${sectomin(currentsong.currentTime)}/${sectomin(currentsong.duration)}`
    document.querySelector(".circle").style.left =
    (currentsong.currentTime/currentsong.duration) * 100 +"%";
})
// Add Event listener for seekbar
document.querySelector(".seekbar").addEventListener("click",e=>{
    let percent = (e.offsetX/e.target.getBoundingClientRect().width)*100;
    document.querySelector(".circle").style.left = percent + "%";
        currentsong.currentTime = ((currentsong.duration)*percent)/100;
    })

// Add Event listener for hamburger
document.querySelector(".hamburger").addEventListener("click",e=>{
    document.querySelector(".left").style.left="0";
})
// Add Event listener for close button
document.querySelector(".close").addEventListener("click",e=>{
    document.querySelector(".left").style.left="-120%"
})
// Add Event listener for previous button
previous.addEventListener("click",()=>{
    let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])
    if((index-1)>=0){
        playmusic(songs[index-1])
    }
   })
    // Add Event listener for next button
    next.addEventListener("click",()=>{
        let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])
        if((index+1)<songs.length){
            playmusic(songs[index+1])
        }
    })
    // Add Event listener for volume
    document.querySelector(".range").getElementsByTagName("input")[0]
    .addEventListener("change",(e)=>{
currentsong.volume=parseInt(e.target.value)/100;
if(currentsong.volume>0){
    document.querySelector(".volume>img").src=document.querySelector(".volume>img")
    .src.replace("mute.svg" , "volume.svg")
}
    })
   Array.from(document.getElementsByClassName("card")).forEach(e=>{
    e.addEventListener("click",async item=>{
        songs = await main(`songs/${item.currentTarget.dataset.folder}` )
    })
   })
   document.querySelector(".volume>img").addEventListener("click",(e)=>{
    if(e.target.src.includes("volume.svg")){
       e.target.src= e.target.src.replace("volume.svg","mute.svg")
        currentsong.volume=0;
        document.querySelector(".range").getElementsByTagName("input")[0].value=0
    }
    else{
        e.target.src= e.target.src.replace("mute.svg","volume.svg")
        currentsong.volume= .10;  
        document.querySelector(".range").getElementsByTagName("input")[0].value=10
    }
   })

 let cardcontainer = document.querySelector(".cardcontainer");

cardcontainer.addEventListener("click", async (e) => {
    let button = e.target.closest(".playbutton");

    if (!button) return;

    e.stopPropagation();

    let card = button.closest(".card");
    let folder = card.dataset.folder;

    songs = await main(`songs/${folder}`);
    if (songs.length > 0) {
        playmusic(songs[0]);
    }
}); 

}
getsong()