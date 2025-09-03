var PLAY = 1;
var END = 0;
var gameState = PLAY;

var score = 0;
var coins = 0;
var boosterScore = 100;

var gameOver, gameOverImg, restart, restartImg;

var backgroundImg;
var Player, playerImge;
var bullet, bulletImg;

var zom, zomImg1, zomImg2, deadZomImg;
var virus, virusImg;
var booster, boosterImg, coinsImg;

function preload() {
  backgroundImg = loadImage("../Images/bg.png");
  playerImge = loadImage("../Images/Player1.gif");
  zomImg1 = loadImage("../images/zom1.png");
  zomImg2 = loadImage("../images/zom2.png");
  bulletImg = loadImage("../images/bullet.png");
  virusImg = loadImage("../images/virus.png");
  deadZomImg = loadImage("../images/zomDead.png");
  boosterImg = loadImage("../images/power.png");
  coinsImg = loadImage("../images/coins.png");
  gameOverImg = loadImage("../images/gameover.jpg");
  restartImg = loadImage("../images/restart.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  bg = createSprite(width / 2, height / 2);
  bg.addImage(backgroundImg);
  let scaleX = width / backgroundImg.width;
  let scaleY = height / backgroundImg.height;
  bg.scale = Math.max(scaleX, scaleY);
  //bg.velocityX = -3;

  Player = createSprite(width / 2, height / 2);
  Player.scale = 0.4;
  Player.addImage(playerImge);

  gameOver = createSprite(width / 2, height / 2 - 50);
  gameOver.addImage(gameOverImg);
  gameOver.visible = false;
  gameOver.depth = 1000;

  restart = createSprite(width / 2, height / 2 + 100);
  restart.addImage(restartImg);
  restart.visible = false;
  restart.depth = 1000;

  coinsGroup = new Group();
  zombieGroup = new Group();
  boosterGroup = new Group();
  bulletGroup = new Group();

  score = 0;
  coins = 0;
}

function draw() {
  background(255);

  if (gameState === PLAY) {
    gameOver.visible = false;
    restart.visible = false;

    if (keyDown("w")) {
      Player.y = Player.y - 7;
    }
    if (keyDown("s")) {
      Player.y = Player.y + 7;
    }
    if (keyDown("a")) {
      Player.x = Player.x - 5;
    }
    if (keyDown("d")) {
      Player.x = Player.x + 5;
    }

    if (keyDown("space")) {
      bullet = createSprite(Player.x + 60, Player.y - 75);
      bullet.addImage(bulletImg);
      bullet.scale = 0.05;
      bullet.velocityX = 50;
      bulletGroup.add(bullet);
    }

    zombie();
    coin();
    booster();

    if (zombieGroup.isTouching(Player)) {
      gameState = END;
    }

    bulletGroup.overlap(zombieGroup, function(bullet, zombie) {
      score = score + 1;
      zombie.remove();
      bullet.remove();
    });

    coinsGroup.overlap(Player, function(coin) {
      coins = coins + 1;
      coin.remove();
    });

    if (boosterGroup.isTouching(Player)) {
      boosterScore = 500;
      zombieGroup.setVelocityXEach(-2);
      boosterGroup.destroyEach();
    }

  } else if (gameState === END) {
    gameOver.visible = true;
    restart.visible = true;

    zombieGroup.setVelocityXEach(0);
    coinsGroup.setVelocityXEach(0);
    boosterGroup.setVelocityXEach(0);
    bulletGroup.setVelocityXEach(0);

    zombieGroup.setLifetimeEach(-1);
    coinsGroup.setLifetimeEach(-1);
    boosterGroup.setLifetimeEach(-1);
    bulletGroup.setLifetimeEach(-1);
  }

  drawSprites();

  if (gameState === END && mouseIsPressed) {
    if (
      mouseX > restart.position.x - restart.width / 2 &&
      mouseX < restart.position.x + restart.width / 2 &&
      mouseY > restart.position.y - restart.height / 2 &&
      mouseY < restart.position.y + restart.height / 2
    ) {
      reset();
    }
  }

  textSize(50);
  fill("red");
  text("Score: " + score, 200, 50);
  text("Coins: " + coins, 600, 50);
}

function booster() {
  if (frameCount % 300 === 0) {
    var boost = createSprite(
      width + 50,
      Math.round(random(80, height - 50)),
      40,
      10
    );
    boost.addImage(boosterImg);
    boost.scale = 0.5;
    boost.velocityX = -3;
    boost.lifetime = 200;
    boost.depth = Player.depth;
    Player.depth = Player.depth + 1;
    boosterGroup.add(boost);
  }
}

function coin() {
  if (frameCount % 100 === 0) {
    var coin = createSprite(width + 50, Math.round(random(80, height - 50)), 40, 10);
    coin.addImage(coinsImg);
    coin.scale = 0.5;
    coin.velocityX = -5;
    coin.lifetime = 200;
    coinsGroup.add(coin);
  }
}

function zombie() {
  var rand2 = Math.round(random(50, 250));
  if (frameCount % rand2 === 0) {
    var zom = createSprite(width + 50, Math.round(random(50, height - 50)), 10, 40);
    zom.velocityX = -6;
    var rand = Math.round(random(1, 3));
    switch (rand) {
      case 1:
        zom.addImage(zomImg1);
        break;
      case 2:
        zom.addImage(zomImg2);
        break;
      case 3:
        zom.addImage(virusImg);
        break;
    }
    zom.scale = 0.5;
    zom.lifetime = 300;
    zombieGroup.add(zom);
  }
}

function reset() {
  gameState = PLAY;
  gameOver.visible = false;
  restart.visible = false;

  zombieGroup.destroyEach();
  boosterGroup.destroyEach();
  coinsGroup.destroyEach();
  bulletGroup.destroyEach();

  score = 0;
  coins = 0;
  boosterScore = 100;

  Player.position.x = width / 2;
  Player.position.y = height / 2;

  bg.position.x = width / 2;
  bg.position.y = height / 2;
  bg.velocityX = -3;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  bg.position.x = width / 2;
  bg.position.y = height / 2;

  let scaleX = width / backgroundImg.width;
  let scaleY = height / backgroundImg.height;
  bg.scale = Math.max(scaleX, scaleY);

  Player.position.x = width / 2;
  Player.position.y = height / 2;

  gameOver.position.x = width / 2;
  gameOver.position.y = height / 2 - 50;
  gameOver.depth = 1000;

  restart.position.x = width / 2;
  restart.position.y = height / 2 + 100;
  restart.depth = 1000;
}
