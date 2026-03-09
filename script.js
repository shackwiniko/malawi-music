const adminPassword = "2001";
let musicList = [];

// Load from localStorage
window.onload = function() {
    const stored = localStorage.getItem("malawiMusicList");
    if(stored){
        musicList = JSON.parse(stored);
        displayMusic();
    }
}

function loginAdmin() {
    const input = document.getElementById("adminPassword").value;
    const msg = document.getElementById("loginMsg");
    if(input === adminPassword){
        document.getElementById("uploadContainer").style.display = "block";
        document.getElementById("loginContainer").style.display = "none";
    } else {
        msg.textContent = "Incorrect password!";
    }
}

function uploadMusic() {
    const name = document.getElementById("musicName").value.trim();
    const audioFile = document.getElementById("musicFile").files[0];
    const imageFile = document.getElementById("musicImage").files[0];

    if(!name || !audioFile){
        alert("Please provide song name and audio file.");
        return;
    }

    const readerAudio = new FileReader();
    readerAudio.onload = function(eAudio){
        const audioData = eAudio.target.result;

        if(imageFile){
            const readerImg = new FileReader();
            readerImg.onload = function(eImg){
                const imgData = eImg.target.result;
                musicList.push({name, audioData, imgData, fileName: audioFile.name});
                localStorage.setItem("malawiMusicList", JSON.stringify(musicList));
                displayMusic();
                resetForm();
            }
            readerImg.readAsDataURL(imageFile);
        } else {
            musicList.push({name, audioData, imgData:null, fileName: audioFile.name});
            localStorage.setItem("malawiMusicList", JSON.stringify(musicList));
            displayMusic();
            resetForm();
        }
    }
    readerAudio.readAsDataURL(audioFile);
}

function resetForm(){
    document.getElementById("musicName").value = "";
    document.getElementById("musicFile").value = "";
    document.getElementById("musicImage").value = "";
}

function deleteSong(index){
    if(confirm("Are you sure you want to delete this song?")){
        musicList.splice(index,1);
        localStorage.setItem("malawiMusicList", JSON.stringify(musicList));
        displayMusic();
    }
}

function displayMusic(){
    const container = document.getElementById("musicList");
    container.innerHTML = "";
    musicList.forEach((song,index)=>{
        const div = document.createElement("div");
        div.className = "music-item";
        div.innerHTML = `
            <div class="audio-container">
                ${song.imgData? `<img src="${song.imgData}" alt="thumb">` : ''}
                <span>${song.name}</span>
                <audio controls src="${song.audioData}"></audio>
                <a href="${song.audioData}" download="${song.fileName}">Download</a>
            </div>
            ${adminPassword ? `<button onclick="deleteSong(${index})">Delete</button>` : ''}
        `;
        container.appendChild(div);
    });
}