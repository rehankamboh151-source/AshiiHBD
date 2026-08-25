const PASSWORD = "2007";
let entered = "";

const pages = [...document.querySelectorAll(".page")];

function goTo(number){
  pages.forEach(p => p.classList.remove("active"));
  const target = document.getElementById("page" + number);
  if(target) target.classList.add("active");
}

function updateDots(){
  document.querySelectorAll("#dots i").forEach((dot,i)=>{
    dot.classList.toggle("on", i < entered.length);
  });
}

function unlock(){
  if(entered === PASSWORD){
    document.getElementById("error").textContent = "";
    goTo(2);
    setTimeout(()=>goTo(3), 3000);
  }else{
    document.getElementById("error").textContent = "Wrong passkey ♡";
    entered = "";
    updateDots();
  }
}

document.querySelectorAll(".keypad button").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const n = btn.dataset.num;
    const action = btn.dataset.action;

    if(action === "clear"){
      entered = entered.slice(0,-1);
    }else if(action === "enter"){
      unlock();
      return;
    }else if(n && entered.length < 4){
      entered += n;
      if(entered.length === 4) setTimeout(unlock,180);
    }
    updateDots();
  });
});

document.querySelectorAll("[data-next]").forEach(btn=>{
  btn.addEventListener("click",()=>{
    goTo(btn.dataset.next);
    if(btn.dataset.next === "5") burstHearts(20);
    if(btn.dataset.next === "9") burstHearts(25);
    if(btn.dataset.next === "10") burstHearts(50);

    if(btn.dataset.next === "1") {
      entered = "";
      updateDots();
    }
  });
});

document.getElementById("hintBtn").addEventListener("click",()=>{
  alert("Hint: the password is 2007 ♡");
});

document.getElementById("celebrate").addEventListener("click",()=>{
  burstHearts(100);
});


function burstHearts(count=40){
  const box = document.getElementById("hearts");

  for(let i=0;i<count;i++){
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = Math.random() > .5 ? "♥" : "✦";
    h.style.left = Math.random()*100 + "vw";
    h.style.animationDuration = (2.2 + Math.random()*3.2) + "s";
    h.style.animationDelay = Math.random()*.7 + "s";
    h.style.fontSize = (9 + Math.random()*15) + "px";
    box.appendChild(h);
    setTimeout(()=>h.remove(),6500);
  }
}

setTimeout(()=>{
  if(document.getElementById("page2").classList.contains("active")){
    goTo(3);
  }
},4200);
