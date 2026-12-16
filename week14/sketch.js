//let handPose;
let video;
// let hands = [];
// let connections;
let button;
let timer = 15;
let reset = false;
let imageModelURL= "https://teachablemachine.withgoogle.com/models/ZECZvtdCd/";
let classifier;
let label ="Model loading...";

async function setup() {
  createCanvas(windowWidth, windowHeight); 
   rectMode(CENTER);

  //handPose = await ml5.handPose({maxHands: 2}, {flipHorizontal: true});
  // Create the video and hide it
  video = createCapture(VIDEO, {flipped: true});
  video.size(width/2, height/2);
  video.hide();
    classifier = await ml5.imageClassifier(imageModelURL);

  classifier.classifyStart(video,gotResult);

 // start detecting hands from the webcam video
  //handPose.detectStart(video, gotHands);
  // Get the skeletal connection information
  //connections = handPose.getConnections();
 
}

function gotResult(results){
    if (results && results){
      label = results.label;
    }
}

function draw() {
    background(220);
  // Draw the webcam video
  image(video, 0, 0, width/2, height/2); 
  fill(0);
  textSize(24);
  textAlign(CENTER, CENTER);
  text(label, width/2, height - 40);
  
   curlyClock();

//   // Draw the skeleton connections
//   for (let i = 0; i < hands.length; i++) {
//     let hand = hands[i];
//     //console.log(hand);
//     for (let j = 0; j < connections.length; j++) {
//       let pointAIndex = connections[j][0];
//       let pointBIndex = connections[j][1];
//       let pointA = hand.keypoints[pointAIndex];
//       let pointB = hand.keypoints[pointBIndex];
//       stroke(255, 0, 0);
//       strokeWeight(2);
//       line(pointA.x, pointA.y, pointB.x, pointB.y);
//     }
//   }

//   // Draw skeletal hands
//    for (let i = 0; i < hands.length; i++) {
//     let hand = hands[i];
//     for (let j = 0; j < hand.keypoints.length; j++) {
//       let keypoint = hand.keypoints[j];
//       fill(0, 255, 0);
//       noStroke();
//       circle(keypoint.x, keypoint.y, 10);
//     }
//   }
 }



// // Callback function for when handPose outputs data
// function gotHands(results) {
//   // save the output to the hands variable
//   hands = results;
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
    button.mousePressed(startTimer);
    button.size(100,50);
    button.style("font-family", "Bodoni");
    button.style("font-size", "20px");

  //TIMER

    fill(0);
    textSize(30);
    noStroke();
    textAlign(CENTER);
    textFont('Courier New');
    if (timer>0 && reset){
        if (frameCount%60 == 0 && timer > 0){
            timer --;
        }
    }

    if (reset){
        text(timer, 10,280); 
    }
    
  pop(); //fixed by LLM - it allows the clock to be on the right side of the video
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

