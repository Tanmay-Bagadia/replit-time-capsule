function initBoard(boardWidth, boardHeight) {
    // boardWidth and boardHeight are integers
    // initialize a gameboard which has boardWidth tiles across and 
    // boardHeight tiles in height
    //every tile has a numerical id, from 0 to the number of tiles on the board-1.
    //every tile will toggle its live/dead status on click.
    let tile_text = "";
    let num_tiles = boardWidth * boardHeight;
    for (n = 0; n < num_tiles; n++) {
      tile_text += "<div id = " + n + " class = " + "tile ";
      tile_text += "onclick = " + "flipTile(" + n + ")" + " >"
      tile_text += "</div>";
    }
    document.getElementById("board").innerHTML = tile_text;
  }
  
  function setBoardDim(boardWidth, boardHeight, tile_width) {
    //controls the styling for the tiles
    document.getElementById("board").style.width = boardWidth * tile_width + "px";
    document.getElementById("board").style.height = boardHeight * tile_width + "px";
  }
  
  function setTileSize(tile_Width, num_Tiles) {
    //updates each tile on the initialized board with a user defined width (tiles are square)
    for (i = 0; i < num_Tiles; i++) {
      document.getElementById(i).style.width = tile_Width + "px";
      document.getElementById(i).style.height = tile_Width + "px";
    }
  }
  
  function flipTile(n) {
    //change the tiles status to alive
    let tile = document.getElementById(n);
    if (tile.className == "tile alive") {
      tile.className = "tile dead";
    } else if (tile.className == "tile dead") {
      tile.className = "tile alive";
    } else {
      tile.className = "tile alive";
    }
  }
  
  function onEdge(idx, boardWidth, boardHeight) {
    //idx, boardWidth, and boardHeight are all integers.
    //returns true if the index would be on the edge of a 
    //board which was boardWidth tiles wide
    //and boardHeight tiles high 
    if ((idx % boardWidth == 0) ||
      (idx < boardWidth) ||
      (idx > boardWidth * (boardHeight - 1)) ||
      ((idx + 1) % boardWidth == 0)) {
      return true;
    } else {
      return false;
    }
  }
  
  function numberOfNeighbours(tile_id, boardWidth) {
    //counts the number of neighbours of the tile with id == tile_id
    //Tile_id is a positive integer (the index)
    // DO NOT CALL WITH AN INDEX ON THE EDGE OF THE BOARD!
    //(the index of the tile counted starting from 0
    // from the top left to the top right, and top to bottom)
    // returns the number of living neigbours of the tile with index tile_id
    // boardWidth is a positive integer
    let count = 0;
    if (document.getElementById(tile_id - (boardWidth + 1)).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(tile_id - boardWidth).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(tile_id - (boardWidth - 1)).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(tile_id - 1).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(tile_id + 1).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(tile_id + (boardWidth - 1)).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(tile_id + boardWidth).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(tile_id + (boardWidth + 1)).className == "tile alive") {
      count += 1;
    }
    return count;
  }
  
  function setRandom() {
    //the set random button function. Takes the user defined width and height,
    // sets tiles alive at random on the board. 
    let board_height = document.getElementById("heightInput").value;
    let board_width = document.getElementById("widthInput").value;
    let num_tiles = board_height * board_width;
    setRandomAlive(num_tiles);
  }
  
  function setRandomAlive(num_tiles) {
    // sets tiles alive at random on the board. 
    let fraction_alive = document.getElementById("fractionAlive").value;
    for (idx = 0; idx < num_tiles; idx++) {
  
      if (Math.random() < fraction_alive) {
        document.getElementById(idx).className = "tile alive";
      } else {
        document.getElementById(idx).className = "tile dead";
      }
    }
  }
  
  function setEdgesDead(boardWidth, boardHeight) {
    //sets the edges of the board to dead. This simplifies finding the number of 
    //neighbours
    let num_tiles = boardWidth * boardHeight;
    for (idx = 0; idx < num_tiles; idx++) {
      //edge of board
      if (onEdge(idx, boardWidth, boardHeight)) {
        document.getElementById(idx).className = "tile dead";
      }
    }
  }
  
  function setDead(num_tiles) {
    //set all tiles dead
    for (idx = 0; idx < num_tiles; idx++) {
      document.getElementById(idx).className = "tile dead";
    }
  }
  
  function setAllDead() {
    //a wrapper for a clear button
    let board_height = document.getElementById("heightInput").value;
    let board_width = document.getElementById("widthInput").value;
    let num_tiles = board_height * board_width;
    setDead(num_tiles);
  }
  
  function updateState(boardWidth, boardHeight) {
    //updates the tiles according to the rules of game of life by John Conway.
    //checks the number of neigbours of each tile, and flags each tile for life or death
    //updates each tile accordingly
    let tileNeighbours = [];
    let newStatus;
    let board_size = boardWidth * boardHeight;
    for (i = 0; i < board_size; i++) {
      if (onEdge(i, boardWidth, boardHeight)) {
        tileNeighbours.push(0);
      } else {
        newStatus = numberOfNeighbours(i, boardWidth);
        if (document.getElementById(i).className == "tile alive") {
          if (newStatus < 2) {
            newStatus = 0;
          } else if ((newStatus == 2) || (newStatus == 3)) {
            newStatus = 1;
          } else {
            newStatus = 0;
          }
        } else {
          if (newStatus == 3) {
            newStatus = 1;
          } else {
            newStatus = 0;
          }
        }
        tileNeighbours.push(newStatus);
      }
    }
    for (i = 0; i < board_size; i++) {
      if (tileNeighbours[i] == 0) {
        document.getElementById(i).className = "tile dead";
      } else {
        document.getElementById(i).className = "tile alive";
      }
    }
  }
  
  function countNeighbours(t_tl, t_t, t_tr, t_l, t_r, t_bl, t_b, t_br) {
    //the 8 arguments are integers less than the number of the tiles on the board.
    //the 8 arguments are the indices of tiles. 
    // returns the number of tiles alive of the 8 tiles checked by index.
    let count = 0;
    if (document.getElementById(t_tl).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(t_t).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(t_tr).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(t_l).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(t_r).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(t_bl).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(t_b).className == "tile alive") {
      count += 1;
    }
    if (document.getElementById(t_br).className == "tile alive") {
      count += 1;
    }
    return count;
  }
  
  function updateStateWrap(boardWidth, boardHeight) {
    //updates the tiles according to the rules of game of life by John Conway.
    //Wraps the board, the top edge connects to the bottom edge and the left to the right.
    //checks the number of neigbours of each tile, and flags each tile for life or death
    //updates each tile accordingly
    let tileNeighbours = [];
    let newStatus = 0;
    let numNeighbours = 0;
    let board_size = boardWidth * boardHeight;
    let first_of_last = boardWidth * (boardHeight - 1);
    for (i = 0; i < board_size; i++) {
      numNeighbours = 0;
      if (i < boardWidth) //top
      {
        if (i == 0) //top left
        {
          numNeighbours = countNeighbours(board_size - 1, first_of_last, first_of_last + 1, boardWidth - 1, 1, 2 * boardWidth - 1, boardWidth, boardWidth + 1);
        } else if (i == (boardWidth - 1)) //top right
        {
          numNeighbours = countNeighbours(board_size - 2, board_size - 1, first_of_last, boardWidth - 2, 0, 2 * (boardWidth - 1), 2 * boardWidth - 1, boardWidth);
        } else // top
        {
          numNeighbours = countNeighbours(i + first_of_last - 1, i + first_of_last, i + first_of_last + 1, i - 1, i + 1, i + boardWidth - 1, i + boardWidth, i + boardWidth + 1);
        }
      } else if (i >= first_of_last) // bottom
      {
        if (i == first_of_last) //bottom left
        {
          numNeighbours = countNeighbours(first_of_last - 1, first_of_last - boardWidth, first_of_last - boardWidth + 1, board_size - 1, first_of_last + 1, boardWidth - 1, 0, 1);
        } else if (i == (board_size - 1)) //bottom right
        {
          numNeighbours = countNeighbours(first_of_last - 2, first_of_last - 1, first_of_last - boardWidth, board_size - 2, first_of_last, boardWidth - 2, boardWidth - 1, 0);
        } else {
          numNeighbours = countNeighbours(i - boardWidth - 1, i - boardWidth, i - boardWidth + 1, i - 1, i + 1, i - first_of_last - 1, i - first_of_last, i - first_of_last + 1);
        }
      } else //not on top or bottom 
      {
        if ((i % boardWidth) == 0) //on left
        {
          numNeighbours = countNeighbours(i - 1, i - boardWidth, i - boardWidth + 1, i + boardWidth - 1, i + 1, i + 2 * boardWidth - 1, i + boardWidth, i + boardWidth + 1);
        } else if (((i + 1) % boardWidth) == 0) // on right
        {
          numNeighbours = countNeighbours(i - boardWidth - 1, i - boardWidth, i - 2 * boardWidth + 1, i - 1, i - boardWidth + 1, i + boardWidth - 1, i + boardWidth, i + 1);
  
        } else // not on edge
        {
          numNeighbours = numberOfNeighbours(i, boardWidth);
        }
      }
      //from the number of neighbours found for the given tile, 
      // select the future status of the tile accordingly.
      //these are the 4 simple rules for John Conways game of life.
      if (document.getElementById(i).className == "tile alive") {
        if (numNeighbours < 2) {
          newStatus = 0;
        } else if ((numNeighbours == 2) || (numNeighbours == 3)) {
          newStatus = 1;
        } else {
          newStatus = 0;
        }
      } else {
        if (numNeighbours == 3) {
          newStatus = 1;
        } else {
          newStatus = 0;
        }
      }
      tileNeighbours.push(newStatus);
    }
    // update the status of the tile 
    for (i = 0; i < board_size; i++) {
      if (tileNeighbours[i] == 0) {
        document.getElementById(i).className = "tile dead";
      } else {
        document.getElementById(i).className = "tile alive";
      }
    }
  }
  
  function setTileAlive(n) {
    //n is a non 0 integer
    //sets the tile with unique id n to alive.
    document.getElementById(n).className = "tile alive";
  }
  
  function run() {
    //the run button function. Takes the width and height from the inputs 
    let gameBoardWidth = Number(document.getElementById("widthInput").value);
    let gameBoardHeight = Number(document.getElementById("heightInput").value);
    if (document.getElementById("wrap").className == "wrap") {
      updateStateWrap(gameBoardWidth, gameBoardHeight);
    } else {
      updateState(gameBoardWidth, gameBoardHeight);
    }
  }
  
  function wrap_or_not() {
    let tile = document.getElementById("wrap");
    if (tile.className == "wrap") {
      tile.className = "not_wrap";
      tile.innerHTML = "Not Wrapped";
    } else {
      tile.className = "wrap";
      tile.innerHTML = "Board Wraps";
    }
  }
  
  function runGame() {
    let gameStepTime = document.getElementById("timeStep").value;
    game_is_live = setInterval(run, gameStepTime);
    document.getElementById("runButton").disabled = true;
  }
  
  function pauseGame() {
    clearInterval(game_is_live);
    document.getElementById("runButton").disabled = false;
  }
  
  function start() {
    document.getElementById("board").innerHTML = "";
    let gameBoardWidth = Number(document.getElementById("widthInput").value);
    let gameBoardHeight = Number(document.getElementById("heightInput").value);
    let tile_width = Number(document.getElementById("tileWidth").value);
    let numTiles = gameBoardWidth * gameBoardHeight;
    initBoard(gameBoardWidth, gameBoardHeight);
    setBoardDim(gameBoardWidth, gameBoardHeight, tile_width);
    setTileSize(tile_width, numTiles);
    setDead(numTiles);
    setEdgesDead(gameBoardWidth, gameBoardHeight);
    setRandom(numTiles);
  
  }
  
  start();