// 캐릭터의 움직임을 제어하기 위한 변수들
let pupilOffsetX = 0;
let pupilOffsetY = 0;
let headTilt = 0;
let isWinking = false;
let isMouthOpen = false;
let mouthOffsetX = 0; // 입의 가로 움직임
let mouthOffsetY = 0; // 입의 세로 움직임

function setup() {
  // 1. 캔버스 설정
  createCanvas(600, 400);
  angleMode(RADIANS); // 회전 단위를 라디안으로 설정
}

// draw 함수는 1초에 여러 번 반복 실행되어 애니메이션을 만듭니다.
function draw() {
  // --- 부드러운 그라데이션 배경 ---
  for (let i = 0; i < height; i++) {
    let inter = map(i, 0, height, 0, 1);
    let c = lerpColor(color(230, 240, 255), color(255, 250, 240), inter);
    stroke(c);
    line(0, i, width, i);
  }

  // --- 마우스 위치에 따라 눈동자와 입 위치 계산 ---
  // map(값, 현재범위시작, 현재범위끝, 바꿀범위시작, 바꿀범위끝)
  pupilOffsetX = map(mouseX, 0, width, -5, 5);
  pupilOffsetY = map(mouseY, 0, height, -5, 5);
  // 입이 눈보다 조금 더 적게 움직이도록 범위를 조절합니다.
  mouthOffsetX = map(mouseX, 0, width, -3, 3);
  mouthOffsetY = map(mouseY, 0, height, -2, 4);


  // --- 캐릭터 전체를 그리는 부분 ---
  // push()와 pop()으로 감싸서 회전 효과가 다른 그림에 영향을 주지 않도록 합니다.
  push();

  // 캐릭터의 중심점(얼굴 중앙)으로 좌표계를 이동시키고 회전시킵니다.
  translate(300, 210);
  rotate(headTilt);

  // --- 얼굴 그리기 ---
  fill(255, 220, 180); // 피부색
  stroke(80, 50, 30); // 더 진한 테두리 색
  strokeWeight(3);
  ellipse(0, 0, 220, 280); // 기준점이 (0,0)으로 바뀜

  // --- 볼터치 추가 ---
  noStroke();
  fill(255, 160, 160, 80);
  ellipse(-65, 30, 50, 30); // 왼쪽 볼
  ellipse(65, 30, 50, 30); // 오른쪽 볼

  // --- 머리카락 그리기 ---
  fill(80, 50, 30);
  noStroke();
  ellipse(0, -65, 240, 100); // 윗머리
  arc(0, -10, 240, 260, PI, TWO_PI); // 앞머리
  rect(-115, -10, 30, 80, 10); // 왼쪽 옆머리
  rect(85, -10, 30, 80, 10); // 오른쪽 옆머리
  fill(255, 255, 255, 60);
  arc(0, -65, 200, 80, PI + 0.5, TWO_PI - 0.5); // 머리 윤기
  stroke(80, 50, 30);
  strokeWeight(2);
  noFill();
  curve(-100, -110, -80, -120, -70, -100, -50, -110); // 왼쪽 잔머리
  curve(100, -110, 80, -120, 70, -100, 50, -110); // 오른쪽 잔머리

  // --- 눈썹 그리기 ---
  stroke(80, 50, 30);
  strokeWeight(5);
  noFill();
  arc(-47, -35, 50, 20, PI + 0.1, TWO_PI - 0.1); // 왼쪽 눈썹
  arc(47, -35, 50, 20, PI + 0.1, TWO_PI - 0.1); // 오른쪽 눈썹

  // --- 안경 그리기 ---
  stroke(20, 20, 20);
  strokeWeight(8);
  noFill();
  rect(-80, -25, 65, 45, 15); // 왼쪽 안경알
  rect(15, -25, 65, 45, 15); // 오른쪽 안경알
  line(-15, -5, 15, -5); // 안경 코 부분

  // --- 눈 그리기 (윙크 기능 추가) ---
  if (isWinking) {
    // 윙크 상태일 때 왼쪽 눈은 감은 모양으로 그립니다.
    stroke(80, 50, 30);
    strokeWeight(4);
    noFill();
    arc(-47, -5, 30, 15, 0, PI);
  } else {
    // 평소에는 왼쪽 눈을 동그랗게 그립니다.
    fill(80, 50, 30);
    noStroke();
    ellipse(-47, -5, 20, 20); // 왼쪽 눈동자
    fill(255, 255, 255, 200);
    ellipse(-42 + pupilOffsetX, -10 + pupilOffsetY, 8, 8); // 왼쪽 하이라이트
  }

  // 오른쪽 눈은 항상 떠있습니다.
  fill(80, 50, 30);
  noStroke();
  ellipse(47, -5, 20, 20); // 오른쪽 눈동자
  fill(255, 255, 255, 200);
  ellipse(52 + pupilOffsetX, -10 + pupilOffsetY, 8, 8); // 오른쪽 하이라이트

  // --- 코 그리기 ---
  stroke(100, 70, 50);
  strokeWeight(3);
  noFill();
  arc(0, 15, 20, 20, HALF_PI - 0.5, HALF_PI + 0.5);

  // --- 입 그리기 (마우스 따라 움직이는 기능 추가) ---
  if (isMouthOpen) {
    // 입 벌린 상태일 때
    fill(80, 50, 30);
    noStroke();
    ellipse(0 + mouthOffsetX, 70 + mouthOffsetY, 40, 50);
  } else {
    // 평소 입 모양
    stroke(200, 50, 50);
    strokeWeight(5);
    noFill();
    arc(0 + mouthOffsetX, 70 + mouthOffsetY, 80, 50, 0.1, PI - 0.1);
  }

  // --- 목과 옷 그리기 ---
  // 회전 효과가 적용되지 않도록 pop()으로 좌표계를 원래대로 되돌립니다.
  pop();

  // 목과 옷은 고정되어 움직이지 않습니다.
  fill(255, 220, 180);
  stroke(80, 50, 30);
  strokeWeight(3);
  rect(275, 330, 50, 60); // 목
  fill(255);
  triangle(275, 390, 245, 360, 305, 390); // 옷 카라
  triangle(325, 390, 355, 360, 295, 390);
  fill(120, 180, 220);
  noStroke();
  rect(0, 390, 600, 10); // 옷 본체
}


// --- 키보드 인터랙션 함수들 ---

// 키보드를 눌렀을 때 호출되는 함수
function keyPressed() {
  if (key === 'w' || key === 'W') {
    isWinking = true;
  } else if (key === 'o' || key === 'O') {
    isMouthOpen = true;
  } else if (keyCode === UP_ARROW) {
    headTilt -= 0.1; // 고개를 왼쪽으로 살짝
  } else if (keyCode === DOWN_ARROW) {
    headTilt += 0.1; // 고개를 오른쪽으로 살짝
  }
}

// 키보드에서 손을 뗐을 때 호출되는 함수
function keyReleased() {
  if (key === 'w' || key === 'W') {
    isWinking = false;
  } else if (key === 'o' || key === 'O') {
    isMouthOpen = false;
  }
}