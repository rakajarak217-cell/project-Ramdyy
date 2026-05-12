const music = document.getElementById('bgMusic');

let isPlaying = false;

function playMusic(){
  music.play();
  isPlaying = true;
}

function toggleMusic(){

  if(isPlaying){

    music.pause();
    isPlaying = false;

  }else{

    music.play();
    isPlaying = true;

  }

}

function goToStory(){

  document.getElementById('hero').classList.remove('active');

  document.getElementById('story').classList.add('active');

  const music = document.getElementById('bgMusic');

music.currentTime = 0;

music.play();

}

function goToGallery(){

  document.getElementById('story').classList.remove('active');

  document.getElementById('gallery').classList.add('active');

}

window.addEventListener('scroll',()=>{

  const photos = document.querySelectorAll('.photo img');

  photos.forEach((photo)=>{

    let speed = window.scrollY * 0.03;

    photo.style.transform =
      `translateY(${speed}px) scale(1.05)`;

  });

});

// PROGRESS BAR

window.addEventListener('scroll', () => {

  const scrollTop =
    document.documentElement.scrollTop;

  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const scrollPercent =
    (scrollTop / height) * 100;

  document.getElementById('progressBar')
    .style.width = scrollPercent + '%';

});

function goToHero(){

  document.getElementById('story').classList.remove('active');

  document.getElementById('gallery').classList.remove('active');

  document.getElementById('hero').classList.add('active');

}

function goToStory(){

  document.getElementById('hero').classList.remove('active');

  document.getElementById('gallery').classList.remove('active');

  document.getElementById('story').classList.add('active');

}

window.addEventListener('load', () => {

  const music = document.getElementById('bgMusic');

  music.volume = 1;

  music.play();

});