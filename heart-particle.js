const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 800;

const settings = {
  particleGap: 2,
  particleSize: 1.3,
  mouseForce: 30,
  noise: 15,
  layerCount: 1,
  layerDistance: 2.6,
  heartBeat: true,
  beatStrength: 86
};

const heart = new NextParticle({
  renderer: 'webgl',
  image: document.querySelector('#valentines'),
  width: window.innerWidth,
  height: window.innerHeight,
  maxWidth: window.innerWidth * (isMobile ? 0.5 : 0.8),
  maxHeight: window.innerHeight * (isMobile ? 0.5 : 0.8),
  particleGap: settings.particleGap,
  particleSize: settings.particleSize,
  mouseForce: settings.mouseForce,
  noise: settings.noise,
  layerCount: settings.layerCount,
  layerDistance: settings.layerDistance 
});

function redraw() {
  const currentIsMobile = window.innerWidth < 800;
  heart.particleGap = settings.particleGap;
  heart.particleSize = settings.particleSize;
  heart.mouseForce = settings.mouseForce;
  heart.noise = settings.noise;
  heart.layerCount = settings.layerCount;
  heart.layerDistance = settings.layerDistance;
  heart.width = window.innerWidth;
  heart.height = window.innerHeight;
  
  const scale = currentIsMobile ? 0.5 : 0.8;
  heart.maxWidth = window.innerWidth * scale;
  heart.maxHeight = window.innerHeight * scale;

  heart.start({
    initPosition: 'none',
    initDirection: 'none' 
  });
}

const gui = new dat.GUI();
gui.add(settings, 'particleGap', 1, 20, 1).onChange(redraw);
gui.add(settings, 'particleSize', .5, 20, .1).onChange(redraw);
gui.add(settings, 'mouseForce', -300, 300, 5).onChange(redraw);
gui.add(settings, 'noise', 0, 100, 1).onChange(redraw);
gui.add(settings, 'layerCount', 1, 15, 1).onChange(redraw);
gui.add(settings, 'layerDistance', 0.1, 20, .1).onChange(redraw);
gui.add(settings, 'heartBeat');
gui.add(settings, 'beatStrength', 0, 500, 1);

if (isMobile) {
  gui.close();
}

window.addEventListener('resize', redraw);

setInterval(() => {
  if (settings.heartBeat) {
    const strength = settings.beatStrength;
    heart.origins.map(o => o.z -= strength);
    setTimeout(() => {
      heart.origins.map(o => o.z += strength);
    }, isMobile ? 200 : 100);
  }
}, isMobile ? 2500 : 1500);

const introScreen = document.getElementById('intro-screen');
const envelope = document.getElementById('envelope');
const spheres = document.querySelectorAll('.sphere');

let introStep = 0;

introScreen.addEventListener('mousemove', (e) => {
  if (introStep >= 4) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 40;
  const y = (e.clientY / window.innerHeight - 0.5) * 40;
  
  if(spheres[0]) spheres[0].style.transform = `translate(${x}px, ${y}px)`;
  if(spheres[1]) spheres[1].style.transform = `translate(${-x * 1.5}px, ${-y * 1.5}px)`;
  if(spheres[2]) spheres[2].style.transform = `translate(${x * 0.5}px, ${-y * 0.5}px)`;
});

const paperText = document.querySelector('.paper p');
const pullCord = document.getElementById('pullCord');

introScreen.addEventListener('click', () => {
  if (introStep === 0) {
    envelope.classList.add('open');
    if (paperText) {
      setTimeout(() => {
        paperText.innerText = "Puxar a carta";
      }, 300);
    }
  } else if (introStep === 1) {
    envelope.classList.add('pull-out');
    if (paperText) {
      setTimeout(() => {
        paperText.style.opacity = '0'; 
      }, 300);
    }
    if (pullCord) {
      setTimeout(() => {
        pullCord.classList.add('visible'); 
      }, 800); 
    }
  } else if (introStep === 2) {
    introScreen.style.transform = 'translateY(-33%)';
  } else if (introStep === 3) {
    introScreen.style.transform = 'translateY(-66%)';
  } else if (introStep >= 4) {
    introScreen.style.transform = 'translateY(-100%)';
    setTimeout(() => {
      introScreen.style.display = 'none';
    }, 800);
  }
  
  introStep++;
});