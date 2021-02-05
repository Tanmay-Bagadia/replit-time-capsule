if (!localStorage.getItem("curr-level")) {
  localStorage.setItem("curr-level", 0);
  localStorage.setItem("moves", 0);
}

if (!localStorage.getItem("moves")) { localStorage.clear(); location.reload(); }

let currLvl = Number(localStorage.getItem("curr-level"));
let moveCount = 0;

/** @type {GroundType[]} */
let levelobjects = [];

function updateLevel() {
  levelobjects = [];
  
  let levelData = levels[currLvl].level;
  for (let y = 0; y < levelData.length; y++) {
    for (let x = 0; x < levelData[y].length; x++) {
      levelobjects.push(new GroundType(levelData[y][x], x, y))
    }
  }
  
  document.querySelector(".game-title").innerHTML = levels[currLvl].name;
  document.querySelector(".game-level").innerHTML = `Level: ${currLvl + 1}`;
  drawLevel();
}

function checkLevel() {
  for (const item of levelobjects) {
    if (item.type == "#") return false;
  }
  return true;
}

function drawLevel() {
  document.querySelector(".game-squares").innerHTML = "";
  
  for (const item of levelobjects) {
    let el = document.createElement("div");
    el.classList.add("block", item.type == "#" ? "lava" : "ground");
    
    el.style.width = `calc(${Math.round(100 / levels[currLvl].level[0].length)}% - ${item.x < levels[currLvl].level[0].length - 1 ? 8 : 14}px)`;
    el.style.height = `calc(${Math.round(100 / levels[currLvl].level.length)}% - ${item.y < levels[currLvl].level.length - 1 ? 10 : 20}px)`;
    
    el.style.left = `calc(${item.x * Math.round(100 / levels[currLvl].level[0].length)}% + ${item.x == 0 ? 6 : 5}px)`;
    el.style.top = `calc(${item.y * Math.round(100 / levels[currLvl].level.length)}% + 8px)`;
    
    
    document.querySelector(".game-squares").appendChild(el);
    
    el.addEventListener("click", () => {
      for (const other of levelobjects) {
        if (other.x == item.x) {
          other.change();
        }
        
        if (other.y == item.y) {
          other.change();
        }
      }

      item.change();
      drawLevel();

      moveCount ++;

      if (checkLevel()) {
        document.querySelector(".gameboard-overlay").style.display = "block";
        document.querySelector(".game-reset").classList.add("hide");
      }
    })
  }
}

function resizeBoard() {
  if (innerWidth > innerHeight) {
    document.querySelector(".gameboard").style.width = innerHeight / 1.5 - 4 + "px";
    document.querySelector(".gameboard").style.height = innerHeight / 1.5 - 4 + "px";
  } else {
    document.querySelector(".gameboard").style.width = innerWidth / 1.5 - 4 + "px";
    document.querySelector(".gameboard").style.height = innerWidth / 1.5 - 4 + "px";
  }

  document.querySelector(".gameboard").style.left = `calc(50vw - ${document.querySelector(".gameboard").clientWidth / 2}px`;
  document.querySelector(".gameboard").style.top =  `calc(50vh - ${document.querySelector(".gameboard").clientHeight / 2}px`;
}

window.onresize = () => {
  resizeBoard();
}