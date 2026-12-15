console.log('Lets Write Javascript');
let songs;
let currfolder;
let sidebarSongs = [];
let currentIndex = -1;
let playToken = 0;
function encodePath(path){
    return path.split("/").map(encodeURIComponent).join("/");
}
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

    let a = await fetch(`${encodePath(folder)}/info.json`);
    let response = await a.json();

    return response.songs;
}

 
const playmusic = (track, pause = false, index = -1) => {
    if (index >= 0) {
        currentIndex = index;
    } else if (songs) {
        const idx = songs.indexOf(track);
        if (idx >= 0) currentIndex = idx;
    }
    const token = ++playToken;
    currentsong.pause();
    currentsong.src = `${encodePath(currfolder)}/` + encodeURIComponent(track);
    if (!pause) {
        currentsong.play().catch(error => {
    if (token === playToken && error.name !== "AbortError") {
        console.error(error);
    }
});
        play.src = "img/pause.svg";
    }
    document.querySelector(".songinfo").textContent = decodeURI(track);
    document.querySelector(".songtime").textContent = "00:00/00:00";
}

function playNext() {
    if (!songs || songs.length === 0) return;
    currentIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % songs.length;
    playmusic(songs[currentIndex], false, currentIndex);
}
function playPrevious() {
    if (!songs || songs.length === 0) return;
    currentIndex = currentIndex < 0 ? songs.length - 1 : (currentIndex - 1 + songs.length) % songs.length;
    playmusic(songs[currentIndex], false, currentIndex);
}

    
   
async function displayalbums() {
    let folders = [
        "Away Fly",
        "Fast Love",
        "Finding her",
        "Hanu Dxit",
        "Happy Mood",
        "Patrick Jordan",
        "play with me",
        "youtube Beats",
        "zcs"
    ];

    let card = document.querySelector(".cardcontainer");
    card.replaceChildren();

    for (let folder of folders) {
        let a = await fetch(`Songs/${encodeURIComponent(folder)}/info.json`);
        let response = await a.json();

        const cardEl = document.createElement("div");
        cardEl.className = "card";
        cardEl.dataset.folder = folder;

        const playDiv = document.createElement("div");
        playDiv.className = "play";
        const playBtn = document.createElement("img");
        playBtn.className = "playbutton";
        playBtn.src = "img/playlist.svg";
        playBtn.alt = "";
        playDiv.appendChild(playBtn);

        const cover = document.createElement("img");
        cover.id = "cardimg";
        cover.src = `Songs/${encodeURIComponent(folder)}/cover.webp`;
        cover.alt = "";

        const title = document.createElement("h2");
        title.textContent = response.title;
        const description = document.createElement("p");
        description.textContent = response.description;

        cardEl.append(playDiv, cover, title, description);
        card.appendChild(cardEl);
    }
}
function displaysongs(songlist) {
    let songul = document.querySelector(".songlist").getElementsByTagName("ul")[0];

    songul.replaceChildren();

    for (const song of songlist) {
        const li = document.createElement("li");

        const icon = document.createElement("img");
        icon.className = "invert";
        icon.src = "img/music.svg";
        icon.alt = "";

        const info = document.createElement("div");
        info.className = "info";
        const nameDiv = document.createElement("div");
        nameDiv.textContent = song.replaceAll("%20", " ");
        const artistDiv = document.createElement("div");
        artistDiv.textContent = "Ayaan";
        info.append(nameDiv, artistDiv);

        const playnow = document.createElement("div");
        playnow.className = "playnow";
        const playNowText = document.createElement("span");
        playNowText.textContent = "Play Now";
        const playIcon = document.createElement("img");
        playIcon.id = "leftplay";
        playIcon.className = "invert";
        playIcon.src = "img/play.svg";
        playIcon.alt = "";
        playnow.append(playNowText, playIcon);

        li.append(icon, info, playnow);
        songul.appendChild(li);
    }
}
async function getsong() {
    songs = await main("Songs/zcs");
    sidebarSongs = [...songs];
    playmusic(songs[0], true);
    displaysongs(songs);
    displayalbums();
let albumcontainer = document.querySelector(".cardcontainer");
albumcontainer.addEventListener("click", async (e) => {
    let card = e.target.closest(".card");
    if (!card) return;

    let folder = card.dataset.folder;

    songs = await main(`Songs/${folder}`);
    sidebarSongs = [...songs];
    currentIndex = -1;
    displaysongs(songs);

    if (e.target.closest(".playbutton") && songs.length > 0) {
        playmusic(songs[0], false, 0);
    }
});
document.querySelector(".songlist").addEventListener("click", e => {
    let li = e.target.closest("li");
    if (!li) return;
    let index = Array.from(li.parentElement.children).indexOf(li);
    songs = sidebarSongs;
    playmusic(songs[index], false, index);
});

play.addEventListener("click",()=>{
    if(currentsong.paused){
        currentsong.play().catch(()=>{})
        play.src="img/pause.svg"
    }
    else{
        currentsong.pause()
        play.src="img/play.svg"
    }
    
})
// play next song automatically when current song ends
currentsong.addEventListener("ended",()=>{
    playNext();
})
// listen for time update
currentsong.addEventListener("timeupdate",()=>{
    document.querySelector(".songtime").textContent=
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
    playPrevious();
});
    // Add Event listener for next button
next.addEventListener("click",()=>{
    playNext();
});
    // Add Event listener for volume
    document.querySelector(".range").getElementsByTagName("input")[0]
    .addEventListener("change",(e)=>{
currentsong.volume=parseInt(e.target.value)/100;
if(currentsong.volume>0){
    document.querySelector(".volume>img").src=document.querySelector(".volume>img")
    .src.replace("mute.svg" , "volume.svg")
}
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


}
getsong()