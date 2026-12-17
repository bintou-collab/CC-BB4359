let handPose;
let video;
let hands = [];
let connections;
let button;
let timer = 15;
let reset = false;
let circles= [];
let gameStarted= false;
let sound;

async function setup() {
    createCanvas(windowWidth, windowHeight); 
    rectMode(CENTER);
    sound =await loadSound('assets/658341__josefpres__8-bit-game-loop-012-simple-mix-4-long-120-bpm.wav');
    sound.play();

    handPose = await ml5.handPose({maxHands: 2}, {flipHorizontal: true});
    // Create the video and hide it
    video = createCapture(VIDEO, {flipped: true});
    video.size(width/2, height/2);
    video.hide();

 // start detecting hands from the webcam video
    handPose.detectStart(video, gotHands);
  // Get the skeletal connection information
    connections = handPose.getConnections();
 
}
// function startGame(){
//     gameStarted= true;
//     button.hide();
// }

function draw() {
    background(12,199,246);
  // Draw the webcam video
    image(video, 0, 0, width/2, height/2);
  //character clock
    curlyClock();

  // Draw the skeleton connections
  for (let i = 0; i < hands.length; i++) {
    let hand = hands[i];
    //console.log(hand);
    for (let j = 0; j < connections.length; j++) {
      let pointAIndex = connections[j][0];
      let pointBIndex = connections[j][1];
      let pointA = hand.keypoints[pointAIndex];
      let pointB = hand.keypoints[pointBIndex];
      stroke(255, 0, 0);
      strokeWeight(2);
      line(pointA.x, pointA.y, pointB.x, pointB.y);
    }
  }

  // Draw skeletal hands
   for (let i = 0; i < hands.length; i++) {
    let hand = hands[i];
    for (let j = 0; j < hand.keypoints.length; j++) {
      let keypoint = hand.keypoints[j];
      fill(0, 255, 0);
      noStroke();
      circle(keypoint.x, keypoint.y, 10);
    }
  }

    let eraser= 20;
    for (let i=circles.length-1;i>=0; i--){
    let c = circles[i];
    let distance= dist(mouseX,mouseY, c.x,c.y);
    if (distance <eraser + c.size/2){
        circles.splice(i,1);
        }
    }

  //circle storing
  for (let i=0; i<circles.length; i++){
    let c= circles[i];
    fill(173,216,230);
    noStroke();
    circle(c.x,c.y,c.size);
  }

   if (gameStarted && hands.length > 0) {
    // Find the index finger tip and thumb tip
    let finger = hands[0].index_finger_tip;
    let thumb = hands[0].thumb_tip;

    // Draw circles at finger positions
    let centerX = (finger.x + thumb.x) / 2;
    let centerY = (finger.y + thumb.y) / 2;
    // Calculate the pinch "distance" between finger and thumb
    let pinch = dist(finger.x, finger.y, thumb.x, thumb.y);


    // This circle's size is controlled by a "pinch" gesture
    circles.push({
        x:centerX,
        y:centerY,
        size: pinch
    });
  
  }
  else if (timer===0){
    gameStarted=false;
  }


}
//   if (hands.length > 0){
//         let hand= hands;
//         if (isAsign(hand)){
//             fill(255,0,0);
//             textSize(32);
//             text("A detected", 50,50);
//         }
//         else if (isBsign(hand)){
//             fill(255,0,0);
//             textSize(32);
//             text("B detected", 50,50);
//         }
//     }



// Callback function for when handPose outputs data
function gotHands(results) {
  // save the output to the hands variable
  hands = results;
  
}


   


//this function was taken from LLM -- taught me to properly isolate the fingers
//I am able to continue creating more signs 
// function isAsign(hand){
//     let wrist = hand.keypoints;
//     let indexTip = hand.keypoints[6];
//     let middleTip = hand.keypoints[7];
//     let ringTip = hand.keypoints[8];
//     let pinkyTip = hand.keypoints[9];
//     //excluding the thumb because the thumb needs to be up when making the A sign in sign language

//     //measuring the distance between each finger tip
//     let indexDist= dist(indexTip.x, indexTip.y, wrist.x, wrist.y);
//     let middleDist= dist(middleTip.x, middleTip.y, wrist.x, wrist.y);
//     let ringDist= dist(ringTip.x, ringTip.y, wrist.x, wrist.y);
//     let pinkyDist= dist(pinkyTip.x, pinkyTip.y, wrist.x, wrist.y);

//     let max= 100;
//     return (indexDist < max && middleDist < max && ringDist < max && pinkyDist < max);
// }



// function isBsign(hand){
//     let wrist = hand.keypoints;
//     let thumbTip = hands[0].thumb_tip;

//     //measuring the distance between each finger tip
//     let thumbDist= dist(thumbTip.x, thumbTip.y, wrist.x, wrist.y);

//     let max= 100;
//     return (thumbDist < max);
// }


function startTimer(){
    timer = 15;
    reset= true;
}

//CURLY CLOCK

function curlyClock(){
  push();
  translate(width * 0.75, 200); //by LLM to move the clock to the upper right side of canvas

  push(); //fixed by LLM to help position the face correctly
  //face
  noStroke();
  fill(150,75,0); //color of skin
  ellipse(0,0, 200, 240);
  pop();

   //first hair puff on the left
  push();
  noStroke();
  translate(-90,-110); //changed by LLM to make sure the hair is above
  fill(0); // color of the hair
  polarEllipses(10,90,20,20);
  pop();

  //second hair puff on the right
  push();
  noStroke();
  translate(90,-110); //changed by LLM
  fill(0); // color of the hair 
  polarEllipses(10,90,20,20);
  pop();

  //bangs
  push();
  translate(0,-110);
  fill(0,0,0); // color of the hair
  ellipse(0,30,190,80);
  pop();

  //eyebrows
  push();
  fill(0);
  rotate(45);
  rect(-50,30,5,30,10);
  rotate(45);
  rect(-45,-30,5,30,10);
  pop();

  //right lashes
  push();
  rotate(45);
  fill(0);
  rect(20,-50,5,10,5);
  rect(27,-50,5,10,5);
  pop();

  //left lashes
  push();
  rotate(100);
  fill(0);
  rect(-40,-35,5,10,5);
  rect(-48,-33,5,10,5);
  pop();

  //eyes
  let xEye= 40;
  let yEye= 0;
  stroke(1); //eyeliner color
  strokeWeight(2); //eyeliner thickness
  fill(255,255,255);
  ellipse(-xEye, -yEye, 30, 20);
  ellipse(xEye, yEye, 30, 20);

  //irises
  fill(90,30,23);
  ellipse(-xEye, -yEye, 15, 15);
  ellipse(xEye, yEye, 15, 15);
 
  //nose
  fill(0);
  rect(0,20,5,20,10);
  
  //mouth
  fill(255);
  ellipse(15, 70, 20, 20);

  blowingBubble();

  //BUTTON
    button = createButton('START');
    button.position(width * 0.75 , 590); //started with LLM help but I changed given coordinates to fit my liking
    //repositions the button underneath the curly clock no matter the width of the screen
    button.mousePressed(startGame);
    button.size(100,50);
    button.style("font-family", "Bodoni");
    button.style("font-size", "20px");

  //TIMER

    fill(0);
    textSize(30);
    noStroke();
    textAlign(CENTER);
    textFont('Courier New');
    if (gameStarted && timer>0 && reset){
        if (frameCount%60 == 0 && timer > 0){
            timer --;
        }
    }

    if (reset && timer >0){
        text(timer, 10,280); 
    }
    else if (reset&& timer=== 0){
        text("TIMES UP!", 10, 300);
        gameStarted = false;
        button.show();
    }
   
    
  pop(); //fixed by LLM - it allows the clock to be on the right side of the video
}
function startGame(){
    button.hide();
    gameStarted= true;
    reset= true;
    timer= 15;
}

function bubbleGum(){
  push();
  noStroke();
  fill(255,192,203,200);
  ellipse(0,0,300); // gum -- changed the x and y by the IDM LLM
  pop();

  push();
  rotate(45);
  noStroke();
  fill(255,255,255,200);
  ellipse(-80,-10,50,100); //large light reflection
  ellipse(-80,70,20,20); //small light reflection
  pop();
}

function blowingBubble(){
  let i=millis()/10000;
  push();
  translate(15,70);
  scale(sin(i));
  bubbleGum();
  pop();
}

