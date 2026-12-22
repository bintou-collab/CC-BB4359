let handPose;
let video;
let hands = [];
let connections;
let penX= 105;
let penY= 70;
let drawing=[];

async function setup() {
  createCanvas(640, 480);
  handPose = await ml5.handPose({maxHands: 2}, {flipHorizontal: true});
  // Create the video and hide it
  video = createCapture(VIDEO, {flipped: true});
  video.size(640, 480);
  video.hide();

 // start detecting hands from the webcam video
  handPose.detectStart(video, gotHands);
  // Get the skeletal connection information
  connections = handPose.getConnections();
}

function draw() {
  // Draw the webcam video
  image(video, 0, 0, width, height);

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
   //leaving a trail to make it look like we are drawing with the pen
  for (let i=0; i<drawing.length; i++){
    let draw= drawing[i];
    fill(0,200,255); 
    noStroke();
    push();
    translate(draw.x,draw.y);
    polarEllipses(10,60,20,20); //took the hair puff from the curly clock because I liked the unique shape. I changed it a bit to get a different shape 
    pop();
  }


  // Draw fingers I am using
  if (hands.length> 0){
    let finger = hands[0].index_finger_tip;
    let thumb = hands[0].thumb_tip;
    fill(255,200,0);
    noStroke();
    circle(thumb.x,thumb.y, 10);
    circle(finger.x, finger.y, 10);


    let centerX = (finger.x + thumb.x) / 2;
    let centerY = (finger.y + thumb.y) / 2;
    let pinch = dist(finger.x, finger.y, thumb.x, thumb.y) < 30; //distance between the fingers

    if (pinch && dist(centerX, centerY, penX, penY) < 65){ // calculating the distance of fingers and positioned at the center of the pen
        penX= centerX; // the pen moves with the fingers
        penY = centerY;
        drawing.push({x:penX,y:penY}); // the LLm helped me with connecting the coordinates of the pen to the circles
    }    
  }

  pen(penX, penY);

  function pen(x,y){
    push();
    translate(x,y); 
     rect(-65, -20, 100, 40, 20, 0,0,20); //Reset to the origin. The LLM helped me reposition the pen x and y coordinates so whenever I pinch the pen. It moves with where my fingers are
     noStroke();
     triangle(35, -20, 35, 20, 65, 0);
    pop();
  }

}


// Callback function for when handPose outputs data
function gotHands(results) {
  // save the output to the hands variable
  hands = results;
}
