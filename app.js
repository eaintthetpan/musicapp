const getAudioScreen = document.getElementById('audioScreen');
const prevBtn = document.getElementById('prev'),
      nextBtn = document.getElementById('next'),
      playBtn = document.getElementById('play'),
      stopBtn = document.getElementById('stop')


const getProgress = document.getElementById('progress'),
      getProgressBar = document.getElementById('progress-bar');

const  getVolProgress = document.getElementById('vol-progress');
const  getDisplayTime = document.getElementById('displayTime');

const playIcon = document.querySelector('.fa-play');
console.log(playIcon);

const audios = ['sample1', 'sample2', 'sample3'];

let currIdx = 0;

//    console.log(audio[2]);

function loadAudio(audio){
    getAudioScreen.src = `./source/${audio}.mp3`;

// loadAudio(audio[currIdx]);
}

function playAudio(){
    playIcon.classList.remove('fa-play');
    playIcon.classList.add('fa-pause');

    getAudioScreen.play();  //play is default function
}

function pauseAudio(){
    playIcon.classList.remove('fa-pause');
    playIcon.classList.add('fa-play');

    getAudioScreen.pause(); //play is default function
}


function playandPause(){

    if(getAudioScreen.paused){
        getAudioScreen.play();
    }else{
        getAudioScreen.pause();
    }

}

function nextAudio(){
    currIdx++;

    // 2 > 3

    if (currIdx > audios.length-1){
        currIdx = 0;  
    }
    
    // console.log(currIdx);
    
    loadAudio(audios[currIdx]);
    playAudio();
}


function prevAudio(){
    currIdx--;

    //0 1 2  3-1= 2 1 0

    if(currIdx < 0){
        currIdx = audios.length-1;
    }

    console.log(currIdx);

    loadAudio(audios[currIdx]);
    playAudio();
}

function stopAudio(){

    getAudioScreen.currentTime = 0;
    getProgressBar.style.width = `0%`;
    pauseAudio();
}

function volControls(){
    // console.log(getVolProgress.value);  // 100 / 100=0...1/ 100 = 1..0 to 1

    // volume default key from audio/ Video
    // 1 default
    // 0.5 = half

    getAudioScreen.volume = getVolProgress.value / 100;
}

function updateProgress(e){
    // console.log(e.target);
    // console.log(e.target.duration);
    // console.log(e.target.currentTime);

    const getDuration = e.target.duration;  //const duration
    const currentTime = e.target.currentTime;//* const time

    // object -> {duration : 120, currentTime : 0}  ***object အောက်ကနာမည်ပေးရမယ်
    // const (duration, currentTime) = e.target;  // const duration and time ကိုတစ်ခာတည်းထုတ်


    console.log(getDuration, currentTime);
    console.log((currentTime /getDuration) *100);

    if(currentTime === 0){
        getProgress.width = "0%";
    }else{
        const curProgressPercentage = Math.floor((currentTime / getDuration) * 100);
        // console.log(curProgressPercentage);

        getProgressBar.style.width = `${curProgressPercentage}%`;
    }

    const minute = Math.floor((currentTime / 60));
    const second = Math.floor((currentTime % 60));

    // console.log(minute, second);
    // console.log(typeof minute,typeof second);

    // concat number must be string to use padStart
    const minValue = minute.toString().padStart(2, '0'); //00 : 00
    const secValue = second.toString().padStart(2, '0'); 

    console.log(minValue, secValue);
    // console log(typeof minValue, typeof secValue);

    getDisplayTime.innerHTML = `${minValue} : ${secValue}`;

}

function progressAudioClick(e){
        // console.log(e.target.value);
        // console.log(this);

        const width = e.target.clientWidth;
        const clickX = e.offsetX;
        // console.log(width, clickX);

        const getCurDuration = getAudioScreen.duration;
        // console.log(getCurDuration);

        getAudioScreen.currentTime = (clickX / width) * getCurDuration;
        // console.log(getAudioScreen.currentTime);
    }

getAudioScreen.addEventListener('timeupdate', updateProgress);  //timeupdate only works in audio/vedio
getAudioScreen.addEventListener('play', playAudio);
getAudioScreen.addEventListener('pause', pauseAudio);
stopBtn.addEventListener('click', stopAudio);

playBtn.addEventListener('click', playandPause);
nextBtn.addEventListener('click', nextAudio);
prevBtn.addEventListener('click', prevAudio);

getVolProgress.addEventListener('change', volControls);
getProgress.addEventListener('click', progressAudioClick);


/* es6 - 2015 (ecma6) es7 */

/* const student ={
    name : 'aung aung,
    age : 20,
    address : 'Yangon',
    phone : '12345';
} */
  
/* let (name, age, address, phone) = student; */ 

/* console.log(name);
console.log(age);
console.log(address); */



    
