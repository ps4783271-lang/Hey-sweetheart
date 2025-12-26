function nextScreen(num) {
  // Hide all screens
  const screens = document.querySelectorAll('.screen');
  screens.forEach(screen => {
    screen.classList.remove('active');
  });

  // Show selected screen
  const next = document.getElementById('screen' + num);
  if (next) {
    next.classList.add('active');
  }
}
function nextScreen(num){
  document.querySelectorAll('.screen')
    .forEach(s => s.classList.remove('active'));

  document.getElementById('screen' + num)
    .classList.add('active');

  if(num === 2){
    let percent = 0;
    let interval = setInterval(() => {
      percent += 5;
      document.getElementById("percent").innerText = percent + "%";
      document.getElementById("fill").style.width = percent + "%";

      if(percent >= 120) clearInterval(interval);
    }, 100);
  }
}

function reveal(box){
  if(box.classList.contains("revealed")) return;

  box.classList.add("revealed");

  // Create floating hearts
  for(let i=0;i<5;i++){
    let heart = document.createElement("span");
    heart.classList.add("floating-heart");
    heart.innerText = "💖";
    heart.style.left = Math.random()*80 + "%";
    box.appendChild(heart);

    setTimeout(() => heart.remove(), 1200);
  }
}
function openNote(){
  document.querySelector(".card").classList.add("open");
}
const heartsContainer = document.querySelector(".floating-hearts");

function createHeart(){
  const heart = document.createElement("div");
  heart.classList.add("heart-bg");
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 4 + Math.random() * 4 + "s";
  heart.style.fontSize = 14 + Math.random() * 20 + "px";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

setInterval(createHeart, 400);
function nextPage(){
  alert("Next screen coming soon 💖");
}

