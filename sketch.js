let player = {
  x: 200,
  y: 200,
  w: 36,
  h: 58,
  speed:3
}

let playerImg;

let walls = [];
let margem = 50;
let baseY;
let doorX;
let wallHeight = 20;
let doorWidth = 60;
let playerRoomImg;
let currentScene = 1;
let prevX;
let prevY;
let npc = {
  x:300,
  y:250,
  w:40,
  h:60
};
let dialogue = 0;
let npcImg;
let fadeAlpha = 0;
let isFading = false;

let sword ={
  x:500,
  y:200,
  w:30,
  h:30,
  collected:false
}
let swordImg;
let baseImg;

function preload(){
  playerImg = loadImage("Player.png");
  playerRoomImg = loadImage("DessemberPlayerRoom.png");
  npcImg = loadImage("Dess-Holidays.png");
  swordImg = loadImage("Legendary-Mystic-Twisted-Sword.png");
  baseImg = loadImage("Twisted-Sword-GrassBase.png");
}

function setup() {
  createCanvas(655, 500);
  
  noSmooth();
  setupRoom1();
}

function draw() {
  background(0, 0, 0);
  
  if(currentScene === 1){
    drawRoom1();
  }
  else if(currentScene === 2){
    drawRoom2();
  }
  handleFade();
}

function verifiedCollision() {
  for(let wall of walls) {
    if(
      player.x < wall.x + wall.w &&
      player.x + player.w > wall.x &&
      player.y < wall.y + wall.h &&
      player.y + player.h > wall.y
    ){
      return true;
    }
  }
  return false;
}

function enterDoor(){
  let doorY = baseY - 10;
  let doorW = doorWidth + 50;
  let doorH = wallHeight;
  
  return (
    player.x < doorX + doorW && 
    player.x + player.w > doorX && 
    player.y < baseY + doorH &&
    player.y + player.h > baseY
  )
}

function drawRoom1(){
  background(0);
  image(
  playerRoomImg,
    margem,
    margem + 20,
    585,
    350
  )
  movePlayer();
  
  if(verifiedCollision()){
    undoMove();
  }
  
    fill(194,178,128);
  rect(doorX,baseY - 10,doorWidth + 50,wallHeight);
  
  if(enterDoor()){
    isFading = true;
    currentScene = 2;
    player.x = 300;
    player.y = 100
    fill(255);
    textSize(20);
    text("you left the room",200,250);
    return;
  }
  
  drawWalls();
  drawPlayer();
  
}

function drawRoom2(){
  background(20);
  movePlayer();
  drawNPC();
  drawPlayer();
  if(isNearNPC()){
    showDialogue();
  }
  drawMissionItem();
  checkSword();
}


function undoMove(){
  player.x = prevX;
  player.y = prevY;
}

function setupRoom1(){
  walls = [];
    baseY = height - margem - wallHeight;
  
  //top wall
  walls.push({x:margem, y:margem,w: width - margem * 2 + 30,h:wallHeight});
  
  //door position
  doorX = margem + 60;
  
  //bottom wall left part
  walls.push({x: margem,y: baseY - 10,w: doorX - margem,h: wallHeight});
  
  //bottom wall right part
  walls.push({x:doorX + doorWidth + margem,y:baseY - 10, w:(width-margem)-(doorX + doorWidth),h: wallHeight});
  
  //left wall
  walls.push({x:margem,y:margem,w:20,h:370});
  
  //right wall
  walls.push({x:width-margem + 30,y:margem,w:20,h:370});
}

function movePlayer(){
  prevX = player.x;
  prevY = player.y;
  
  if(keyIsDown (LEFT_ARROW)) player.x -= player.speed;
  if(keyIsDown (RIGHT_ARROW)) player.x += player.speed;
  if(keyIsDown (UP_ARROW)) player.y -= player.speed;
  if(keyIsDown (DOWN_ARROW)) player.y += player.speed;
  
}

function drawPlayer(){
    image (playerImg,player.x,player.y,player.w,player.h);
}

function drawNPC(){
  
  image(npcImg,npc.x,npc.y,npc.w,npc.h);
}
function isNearNPC(){
  return dist(player.x,player.y,npc.x,npc.y) < 80;
}

function showDialogue(){
  fill(0);
  stroke(255);
  strokeWeight(3);
  rect(100,350,450,80);
  noStroke();
  fill(255);
  textSize(16);
  
  if(dialogue === 0){
    text("After Completed Deltarune Survey Programs You Going To The Next Dark World",120,380);
  }
  else if(dialogue === 1){
    text("You Played Survey Programs",120,380)
  }
  else if(dialogue === 2){
    text("You Found The Sword",120,380)
  }
}

function keyPressed(){
  if (keyCode === ENTER){
    dialogue++;
  }
}

function drawWalls(){
  fill(100);
  for(let wall of walls){
    rect(wall.x,wall.y,wall.w,wall.h);
  }
}

function handleFade(){
  if(isFading){
    fadeAlpha += 5;
    fill(0,fadeAlpha);
    rect(0,0,width,height);
    if(fadeAlpha >= 255){
      currentScene = 2;
      player.x = 300;
      player.y = 100;
      fadeAlpha = 0;
      isFading = false
    }
  }
}

function drawMissionItem(){
  image(baseImg,sword.x,sword.y+10,50,25);
  if(!sword.collected){
    image(swordImg,sword.x+10,sword.y-20,sword.w,sword.h)
  }
}

function checkSword(){
  if(
  !sword.collected &&
    player.x < sword.x + sword.w &&
    player.x + player.w > sword.x &&
    player.y < sword.y + sword.h &&
    player.y + player.h > sword.y
  ){
    sword.collected = true;
    dialogue = 2;
  }
}