const datetimeEl = document.getElementById('datetime');
const dot = document.getElementById('dot');

const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function pad(n){ return n.toString().padStart(2,'0'); }

function updateHUD(){
  const now = new Date();
  let hours = now.getHours();
  const minutes = pad(now.getMinutes());
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;

  const monthName = months[now.getMonth()];
  const day = now.getDate();
  const year = now.getFullYear();

  datetimeEl.textContent = `${monthName} ${day}, ${year} ${hours}:${minutes}${ampm}`;
}

updateHUD();
setInterval(updateHUD, 1000);

let isRed = false;
setInterval(()=>{
  isRed = !isRed;
  dot.classList.toggle('red', isRed);
},2000);
