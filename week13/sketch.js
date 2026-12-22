let imageModelURL ="https://teachablemachine.withgoogle.com/models/y6HMJSULq/";
let classifier;
let video;
let label =" ";
let confidence = 0.0;

async function setup(){
    classifier= await ml5.imageClassifier(imageModelURL);
    createCanvas(800, 600);
    background(200,200,50);
    video= createCapture(VIDEO, {flipped: true});
    video.size(500,340);
    video.hide;

    classifier.classifyStart(video, gotResult);
}

function draw(){
    image(video,0,0);
    noStroke();

    fill(255);
    textSize(16);
    textAlign(CENTER);
    text(label, width/2, height - 4);
}

function gotResult(results){
    label = results[0].label;
    confidence ="Confidence: " + nf(results[0].confidence,0,2);
}

