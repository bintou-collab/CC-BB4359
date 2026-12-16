function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0,200,255);

}


function draw() { //moves position of person
    for(i=0; i<10; i++){
        translate(i+40,0);
        person(); //each stick figure will represent 100 ppl
    }
}

function person(){
    ellipse(20,500,30,30); //head
    fill(0);
    line(20,500,20,550); //body
    strokeWeight(6);
    line(20,550,40,590); //right leg
    push();
    translate(-20,10);
    line(20,580,40,540); //left leg
    pop();
    line(5,550,20,530); //left arm
    line(20,528,38,550); //right arm
}