/**
 * Magic stuffz
 * @param {Function} done Callback
 */
function transitionRect(done) {
  document.querySelector(".transitionrect").style.display = "block";
  setTimeout(() => {
    document.querySelector(".transitionrect").style.display = "none";
  }, 3000);
  setTimeout(done, 1500)
}

function uiReset() {
  document.querySelector(".gameboard-overlay").style.display = "none";
  document.querySelector(".game-reset").classList.remove("hide");
}

document.querySelector(".game-reset").addEventListener("click", () => {
  updateLevel();
})

document.querySelector(".game-home").addEventListener("click", () => {
  transitionRect(() => {
    document.querySelector(".game").style.display = "none";
    document.querySelector(".menu").style.display = "block";

    uiReset();
  });
})

document.querySelector(".meta-close").addEventListener("click", () => {
  document.querySelector(".meta-close i").classList.toggle("fa-minus");
  document.querySelector(".meta-close i").classList.toggle("fa-plus");

  document.querySelector(".meta-content").classList.toggle("hide");
})

document.querySelector(".game-next-level").addEventListener("click", () => {
  moveCount += Number(localStorage.getItem("moves"));
  localStorage.setItem("moves", moveCount);
  moveCount = 0;

  if (currLvl == levels.length - 1) {
    document.querySelector(".moves").innerHTML = localStorage.getItem("moves")

    transitionRect(() => {
      document.querySelector(".game").style.display = "none";
      document.querySelector(".win-screen").style.display = "block";

      uiReset();
    });

    return
  }

  uiReset();
  currLvl++;
  localStorage.setItem("curr-level", currLvl);

  updateLevel();
})

document.querySelector(".game-homepage").addEventListener("click", () => {
  transitionRect(() => {
    document.querySelector(".game").style.display = "none";
    document.querySelector(".menu").style.display = "block";

    uiReset();
  });
})


document.querySelector(".btn-play").addEventListener("click", () => {
  transitionRect(() => {
    document.querySelector(".game").style.display = "block";
    document.querySelector(".menu").style.display = "none";

    uiReset();
    updateLevel();
    resizeBoard();
  })
})

document.querySelectorAll(".menu-back").forEach(el => el.addEventListener("click", () => {
  transitionRect(() => {
    document.querySelector(".howpage").style.display = "none";
    document.querySelector(".leaderboard").style.display = "none";
    document.querySelector(".win-screen").style.display = "none";
    document.querySelector(".menu").style.display = "block";
  })
}))

document.querySelector(".btn-how").addEventListener("click", () => {
  transitionRect(() => {
    document.querySelector(".menu").style.display = "none";
    document.querySelector(".howpage").style.display = "block";
  })
})

document.querySelector(".btn-levels").addEventListener("click", () => {
  transitionRect(() => {
    document.querySelector(".menu").style.display = "none";
    document.querySelector(".leaderboard").style.display = "block";
  })
})

document.querySelector(".retry-game").addEventListener("click", () => {
  localStorage.setItem("curr-level", 0);
  localStorage.setItem("moves", 0);
  currLvl = 0;

  transitionRect(() => {
    document.querySelector(".win-screen").style.display = "none";
    document.querySelector(".menu").style.display = "block";
  })
})