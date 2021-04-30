let pac //hoisted variable for pacman
let input = []; //input list
let gameSpeed = 0.125 // for pacman collision to work must be a half number (1, 0.5, 0.25, 0.125, etc)
let tick = 0 //gameticks
let stopped = true // is the game stopped for some reason
let width // maze width
let height //maze height
let middleText = "" //text under ghost gate
let level = 0 //level
let powerTimer = 0 //how pellet time
let score = 0 //score
let powerScore = 100 //score for chomping ghosts
let dotScore = 5 //score for eating dots
let lives = 3 //life count
let livesEnabled = true //lives enabled
let soundEnabled = false //sound enabled
let sound = {} //sounds
let loop //looping sound

document.body.onkeydown = function() { //get input
	if (!(input.includes(event.key))){
		input.push(event.key)
	}
}
document.body.onkeyup = function() { //get input release
	input.splice(input.indexOf(event.key),1)
	if (event.key == "l"){ //toggle lives
		livesEnabled = !livesEnabled
	}else if (event.key == "m"){ //toggle sound
		soundEnabled = !soundEnabled
	}else if (event.key == " " && !(middleText != "paused" && stopped) && middleText != "go!"){ //pause game
		stopped = !stopped
		if (stopped){
			middleText = "paused"
		}else{
			middleText = ""
		}
	}
}
window.onresize = function(){ //resize with screen
	resizeCanvas(window.innerWidth,window.innerHeight)
	CELL = Math.floor(window.innerHeight/30)
	textSize(CELL)
}

function toRad(degrees){ //get rad from deg
	var pi = Math.PI;
	return degrees * (pi/180);
}

dots = [] //list of dots

class Dot{ //dot
	constructor(x,y){
		this.pos = createVector(x,y)
		dots.push(this)
	}
	show(){
		fill(0xff)
		circle(this.pos.x*CELL+(CELL/2),this.pos.y*CELL+(CELL/2),CELL/4)
	}
}
class PowerPellet{ //power pellet
	constructor(x,y){
		this.pos = createVector(x,y)
		dots.push(this)
	}
	show(){
		fill(0xff)
		if (tick % 60 < 30){ //make it flashing
			circle(this.pos.x*CELL+(CELL/2),this.pos.y*CELL+(CELL/2),CELL/2)
		}
	}
}

ghosts = [] //list of ghosts
class Ghost{
	constructor(x,y,type,eaten = false){
		this.eaten = eaten //previously eaten (invulnerable to current power pellet due to being eaten previously)
		this.pos = createVector(x,y)
		this.type = type //which ghost it is (inky, pinky, blinky, or clyde not respectively)
		this.target = this.pos.copy() //where this ghost is going
		this.color = colors[type] //color of ghost
		this.prev = createVector(0,0) //where it was
		ghosts.push(this)
		this.speed = gameSpeed
	}
	update(){
		let end //hoisted end variable
		if (this.type == 0){ //blinky
			end = pfGrid.grid[floor(pac.pos.y)][floor(pac.pos.x)] //end is pacmans coords
		}else if (this.type == 2){ //pinky
			let x = floor(pac.pos.x+(pac.direction.x*4))
			let y = floor(pac.pos.y+(pac.direction.y*4))//end is where pacman is facing 4 tiles ahead (originally 3 but 4 works better with current maze layout)
			let mult = 3
			while ((x > width || y > height || y < 0 || x < 0) || (pfGridArr[y][x] == 0)){ //while the target is invalid bring it closer to pacman.
				x = floor(pac.pos.x+(pac.direction.x*mult))
				y = floor(pac.pos.y+(pac.direction.y*mult))
				mult--
			}
			end = pfGrid.grid[y][x] //set the end
		}else if (this.type == 3){ //clyde
			if (this.pos.dist(pac.pos) > (6)){ //target pacman without a distance less than 6
				end = pfGrid.grid[floor(pac.pos.y)][floor(pac.pos.x)]
			}else{ //go to bottom left corner
				end = pfGrid.grid[textMap.length-2][1]
			}
		}else if (this.type == 1){ //inky
			let blinky = this //failsafe for if blinky doesnt exist
			for (let ghost of ghosts){ //get blinky
				if (ghost.type == 0){
					blinky = ghost
				}
			}
			if (this.pos.dist(pac.pos) > blinky.pos.dist(pac.pos)+1){ //go toward pacman as long as we arent closer than blinky
				end = pfGrid.grid[floor(pac.pos.y)][floor(pac.pos.x)]
			}else{ //go to the bottom left corner
				end = pfGrid.grid[textMap.length-2][1]
			}
		}
		let move = createVector(this.pos.x,this.pos.y) // will be modified later.
		if (this.pos.dist(this.target) < this.speed){ //if close enough to current target
			if (textMap[this.pos.y][this.pos.x] != "t"){ //can turn around in tunnel (to prevent errors)
				pfGrid.grid[this.prev.y][this.prev.x].closed = true
			}
			this.prev = createVector(floor(this.pos.x),floor(this.pos.y)) //set previous
			let start = pfGrid.grid[floor(this.pos.y)][floor(this.pos.x)] //start point
			let p = astar.search(pfGrid,start,end) //gets path
			if (p.length == 0){ //if no path
				for (let node of pfGrid.nodes){ //unclose all nods
					node.closed = false
				}
				end = pfGrid.grid[1][1] //go to top left
				if (this.pos.x < 2 && this.pos.y < 2){ //otherwise go to ghost pen
					end = pfGrid.grid[13][13]
				}
				p = astar.search(pfGrid,start,end) //try again
			}
			this.target = createVector(p[0].y,p[0].x) //set target
			for (let node of pfGrid.nodes){ //unclose nodes (should be done by lib but isnt)
				node.closed = false
			}
		}
		move.sub(this.target) // get difference vector
		move.normalize() //normalize it
		if (powerTimer > 0 && !this.eaten){ //slow when power pelleted
			this.speed = gameSpeed/2
			move.mult(gameSpeed/2)
		}else{
			this.speed = gameSpeed
			if (this.pos.x % gameSpeed != 0 || this.pos.y % gameSpeed != 0 ){
				this.pos.x -= this.pos.x % gameSpeed
				this.pos.y -= this.pos.y % gameSpeed
			}
			move.mult(gameSpeed)
		}
		this.pos.sub(move) //subtract from pos to move it
		if (this.pos.x > textMap[floor(this.pos.y)].length-1){ //screen wrap just in case
			this.pos.x = 1
		}
		if (this.pos.x < 1){
			this.pos.x = textMap[floor(this.pos.y)].length-1
		}
	}
	show(){
		fill(this.color)
		if (powerTimer > 0 && !this.eaten){ //if I should be a scared ghost
			fill(0x0,0x0,0xff) 
			if (tick % 60 <= 30 && powerTimer <= 4){
				fill(0xff) //white flashing toward end of power pellet
			}
		}
		circle(this.pos.x*CELL+(CELL/2),this.pos.y*CELL+(CELL/2),CELL*1.5) 
	}
}

eyes = [] //list of eyes
class Eyes{
	constructor(type,x,y){
		let p //path variable
		eyes.push(this)
		this.type = type //store ghost type
		this.pos = createVector(x,y) //position
		let end = pfGrid.grid[14][13] //go to ghost pen
		let start = pfGrid.grid[floor(this.pos.y)][floor(this.pos.x)] //start point
		for (let node of pfGrid.nodes){
			node.closed = false
		} //unclose all nodes
		p = astar.search(pfGrid,start,end) //gets path
		this.target = createVector(p[0].y, p[0].x) //get inital target
		this.p = p //store path for later
		this.pathIndex = 0 //where in the path are we?
	}
	update(){
		let move = createVector(this.pos.x,this.pos.y) //to be modified
		if (this.pos.dist(this.target) < gameSpeed){ //if close enough to target
			this.pathIndex++ //we are farther in the path
			if (this.pathIndex >= this.p.length-1){ //if the last entry
				this.pos = createVector(13,13) //set pos (can cause errors otherwise)
				new Ghost(this.pos.x,this.pos.y,this.type,true)
				eyes.splice(eyes.indexOf(this),1) //remake the ghost but this time they are eaten, then delete these eyes.
			}
			this.target = createVector(this.p[this.pathIndex].y,this.p[this.pathIndex].x) //otherwise reset target to next in path.
		}
		move.sub(this.target) //get difference vector
		move.normalize() //normalize it
		move.mult(gameSpeed) //movespeed
		this.pos.sub(move) //move
		if (this.pos.x > textMap[floor(this.pos.y)].length-1){ //wrap screen just incase
			this.pos.x = 1
		}
		if (this.pos.x < 1){
			this.pos.x = textMap[floor(this.pos.y)].length-1
		}
	}
	show(){
		fill(0xaa)
		circle(this.pos.x*CELL+(CELL/2),this.pos.y*CELL+(CELL/2),CELL*1.5)
	}
}

class PAC{
	constructor(){
		this.dead = false //im not dead!
		this.pos = createVector(13,22) //set position
		this.mOpen = 0.1 //how open pacman's mouth is
		this.animPolarity = 1 //if its opening mouth or closing mouth
		this.direction = createVector(1,0) //where pacman is going
		this.scoring = false //if I should display scoring text for chomping ghosts
	}
	update(){
		let move = createVector(Number(input.includes("d")-input.includes("a")),Number(input.includes("s")-input.includes("w"))) //get where the player wants to move
		if (move.x != 0 && move.y != 0){
			move.y = 0 //no diagonal movement
		}
		if (textMap[Math.ceil(this.pos.y)+this.direction.y][this.pos.x+this.direction.x] != 0 || textMap[Math.floor(this.pos.y)+this.direction.y][this.pos.x+this.direction.x] != 0 ){ //if im not going to run into a wall
			this.pos.x += this.direction.x*gameSpeed
			this.pos.y += this.direction.y*gameSpeed //move
		}
		if (pac.pos.x % 1 == 0 && pac.pos.y % 1 == 0){ //if pos flat number
			if (textMap[Math.floor(this.pos.y)+move.y][this.pos.x	+move.x] != 0 && (move.x != 0 || move.y != 0)){ // and I wont turn into a wall.
				this.direction = move //turn
			}
		}
		if (this.pos.x > textMap[floor(this.pos.y)].length-1){ //screen wrap
			this.pos.x -= width
		}
		if (this.pos.x < 0){
			this.pos.x += width
		}
		for (let dot of dots){ //dot collision
			if (dot.pos.x == this.pos.x && this.pos.y == dot.pos.y){
				if (dot instanceof PowerPellet){ //if power pellet
					powerTimer = max(0,10-level) //set timer
					if (soundEnabled){
						sound.fruit.play()
					}
					for (let ghost of ghosts){
						ghost.eaten = false //no ghosts are eaten
					}
				}
				score += dotScore //up score
				if (score % 100000 < dotScore){ //give 1up
					lives++
					if (soundEnabled){
						sound.extraLife.play()
					}
				}
				dots.splice(dots.indexOf(dot),1) //remove dot
				if (soundEnabled){
					sound.chomp.play()
				}
			}
		}
		for (let ghost of ghosts){ //ghost collision
			if (ghost.pos.dist(this.pos) < 1){
				if (powerTimer <= 0 || ghost.eaten == true){ //no power pellet active or the ghost was eaten already
					this.dead = true //im dead!
					if (soundEnabled){
						sound.death.play()
					}
					if (livesEnabled){ //if lives are enable reduce by a life
						lives--
					}
				}else{ //if power pellet
					new Eyes(ghost.type,ghost.pos.x,ghost.pos.y) //spawn eyes
					ghosts.splice(ghosts.indexOf(ghost),1) //get rid of ghosts
					stopped = true //game stopped
					this.scoring = true //scoring true
					if (powerScore < 6400){ //up powerScore with a max of 6400
						powerScore *= 2
					}
					score += powerScore // add to score
					if (soundEnabled){
						sound.eatGhost.play()
					}
					if (score % 100000 < powerScore){ //1up
						lives++
						if (soundEnabled){
							sound.extraLife.play()
						}
					}
					setTimeout(function(){ //reset after 500ms
						pac.scoring = false
						stopped = false
					},500)
				}
			}
		}
	}
	show(){
		if (this.scoring == false){ //if not showing score
			if (this.dead){ //if im dead
				stopped = true //stop game
				if (this.mOpen < 170){ //open mouth and basically eat myself
					this.mOpen += 2
				}
				if (this.mOpen >= 169){ //once mouth is open then reset
					reset((lives<=0)*2)
				}
			}else{ //otherwise
				this.mOpen += this.animPolarity*8 //open (or close) mouth
				if (this.mOpen <= 1 || this.mOpen >= 45){ //if angle > 45 or mouth is closed then reverse animation
					this.animPolarity *= -1
				}
			}
			let d //direction in terms of angles not vector
			if (this.direction.x == 1){
				d = 0
			}else if (this.direction.x == -1){
				d = 180
			}else if (this.direction.y == 1){
				d = 90
			}else if (this.direction.y == -1){
				d = 270
			}
			fill(0xff,0xff,0x0)
			arc(this.pos.x*CELL+(CELL/2),this.pos.y*CELL+(CELL/2),CELL*1.5,CELL*1.5,toRad(d+this.mOpen),toRad(d-this.mOpen)) //draw a filled arc
			if (textMap[floor(this.pos.y)][floor(this.pos.x)] == "t"){
				arc(this.pos.x*CELL+(CELL/2)-(width*CELL),this.pos.y*CELL+(CELL/2),CELL*1.5,CELL*1.5,toRad(d+this.mOpen),toRad(d-this.mOpen))
				arc(this.pos.x*CELL+(CELL/2)+(width*CELL),this.pos.y*CELL+(CELL/2),CELL*1.5,CELL*1.5,toRad(d+this.mOpen),toRad(d-this.mOpen))
			}
		}else{ //display score text
			fill(0xff)
			text(String(powerScore),this.pos.x*CELL-(CELL/2),this.pos.y*CELL-(CELL/2))
		}
	}
}

function reset(full=1){ //reset positions, level, or game
	ghosts = [] //clear ghosts eyes and power pellets
	eyes = []
	powerTimer = 0
	if (full >= 1){ //reset dots level
		dots = []
		setUpDots()
	}
	if (full >= 2){ //reset game
		lives = 3
		level = 0
		score = 0
	}
	new Ghost(13,11,0) //recreate ghosts
	new Ghost(13,13,1)
	new Ghost(14,14,2)
	new Ghost(12,14,3)
	pac = new PAC() //reset pacman
	middleText = "ready?" //are you ready?
	if (soundEnabled){
		sound.intro.play()
	}
	setTimeout(function(){ //wait to start
		middleText = "go!" //go!
		stopped = false
		setTimeout(function(){middleText=""},500) //after a bit get rid of the go text
	},4000)
}

function preload(){
	console.log("loading sounds.")
	let start = new Date().getTime()
	sound.chomp = loadSound("sound/chomp.mp3")
	sound.death = loadSound("sound/death.mp3")
	sound.eatGhost = loadSound("sound/chomp ghost.mp3")
	sound.extraLife = loadSound("sound/1up.mp3")
	sound.eyes = loadSound("sound/ghost eaten.mp3")
	sound.eyes.playMode('untilDone')
	sound.intro = loadSound("sound/intro.mp3")
	sound.powerPellet = loadSound("sound/power pellet.mp3")
	sound.powerPellet.playMode('untilDone')
	sound.ghosts = loadSound("sound/ghosts.mp3")
	sound.ghosts.playMode('untilDone')
	sound.fruit = loadSound("sound/fruit.mp3")
	let end = new Date().getTime()-start
	console.log(`sounds loaded in ${end}ms`)
}

function setup(){
	loop = sound.ghosts
	frameRate(60) //make sure fps is 60
	noStroke() //no outlines
	resizeCanvas(window.innerWidth,window.innerHeight)
	drawMap() //make canvas correct size
	colors = [color(0xff,0x0,0x0),color(0x0,0xff,0xff),color(0xff,0xc0,0xcb),color(0xff,0xa5,0x0)] //ghost colors
	pac = new PAC() //pacman
	width = textMap[0].length-1 //set width and height
	height = textMap.length-1
	setUpDots() // set up dots
	textSize(CELL) //set textSize
	reset() //call reset to make ghosts.
}
function draw(){
	if (soundEnabled){
		if (!stopped){
			loop.play()
		}else{
			loop.pause()
		}
		if (eyes.length > 0 && loop != sound.eyes){
			loop.stop()
			loop = sound.eyes
		}else if (powerTimer > 0 && loop != sound.powerPellet 	&& eyes.length == 0){
			loop.stop()
			loop = sound.powerPellet
		}else if (powerTimer <= 0 && eyes.length == 0 && loop 	!= sound.ghosts){
			loop.stop()
			loop = sound.ghosts
		}
	}else{
		loop.pause()
	}
	tick++ //increase tick
	drawMap()
	fill(0xff)
	text(middleText,13*CELL+(CELL/2),17*CELL-(CELL/2)) //middle text
	if (dots.length == 0 && !stopped){ //if level is complete
		level++
		stopped = true
		setTimeout(reset,1500) //stop and after a bit reset (level flashing white is contained in map.js)
	}
	if (powerTimer > 0 && !stopped){ //if powerpellet
		powerTimer -= 1/60 //reduce 1 per second from timer
	}
	for (let dot of dots){ //draw dots
		dot.show()
	}
	for (let ghost of ghosts){ //draw ghosts and update them
		if (!stopped){
			ghost.update()
		}
		ghost.show()
	}
	for (let pair of eyes){ //draw/update eyes
		if (!stopped){
			pair.update()
		}
		pair.show()
	}
	pac.show() //draw/update pacman
	if (!stopped){
		pac.update()
	}
	fill(0x0)
	rect(width*CELL+CELL,0,window.innerWidth-(width*CELL),window.innerHeight)
	textAlign(LEFT,TOP)
	fill(0xff)
	text(`score: ${score}\nlives: ${lives}\nlevel: ${level+1}\nsound enabled: ${soundEnabled} (m to toggle)\nlives enabled: ${livesEnabled} (l to toggle)`,textMap[0].length*CELL,0) //draw information
	textAlign(CENTER,CENTER) //realign text
}