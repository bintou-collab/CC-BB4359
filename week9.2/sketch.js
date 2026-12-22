let sound;
let analyze;
let amplitude;

async function setup(){
    createCanvas(windowWidth,windowHeight);
    rectMode(CENTER);
    sound = await loadSound('/media/drums.wav');
    analyze = new p5.Amplitude();
    sound.connect(analyze);
}

function draw(){
    background(255,198,0);
    amplitude = analyze.getLevel();
    let s = map(amplitude,0,1,30,100);
    let move = map(level,0,0.3,0,40,true); //got this 
    //drum
    push();
    translate(width/2, height/2 - move);
    scale(s);
    drums(0,0);
    pop();
}

function drums(){
    ellipse(x,y,50,50);
    rect(x, y, 50, 100, 0, 20,20,0); 

}

function mousePressed(){
    sound.play();
}


