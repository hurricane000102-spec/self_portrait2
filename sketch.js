
function setup() {
  createCanvas(800, 800);
  noLoop();
}

function draw() {
  background(235, 220, 195);


  noStroke();
  fill(190, 120, 100);
  ellipse(400, 400, 600, 600);

  fill(230, 170, 120);
  ellipse(250, 250, 250, 300);

  fill(70, 90, 100);
  rect(480, 100, 180, 600);


  fill(40, 35, 30);
  arc(400, 320, 340, 450, PI, TWO_PI);
  rect(235, 300, 50, 220);


  fill(225, 160, 115);
  ellipse(400, 390, 270, 350);


  fill(190, 95, 80);
  triangle(400, 250, 530, 400, 400, 530);

  fill(245, 195, 135);
  triangle(270, 350, 400, 250, 400, 550);


  fill(35, 55, 65);
  ellipse(345, 360, 65, 35);
  ellipse(455, 385, 35, 65);


  fill(240, 210, 160);
  ellipse(345, 360, 15, 15);
  ellipse(455, 385, 15, 15);


  fill(70, 60, 55);
  triangle(390, 380, 440, 455, 370, 450);


  stroke(50, 40, 35);
  strokeWeight(8);
  line(360, 490, 445, 475);


  noStroke();
  fill(190, 120, 90);
  rect(355, 550, 90, 100);


  fill(40, 65, 85);
  triangle(250, 800, 350, 610, 550, 800);


  stroke(245, 200, 140);
  strokeWeight(5);
  line(150, 200, 300, 300);
  line(520, 550, 650, 650);
  line(200, 600, 300, 700);


}

function mousePressed() {

  redraw();
}
