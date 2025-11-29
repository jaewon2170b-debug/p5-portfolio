function setup() {
  // 1. 캔버스 설정
  createCanvas(600, 400);
  // HSB 색상 모드로 변경 (색상, 채도, 명도, [투명도])
  // 360(색상 범위), 100, 100, 1.0(투명도 범위)
  colorMode(HSB, 360, 100, 100, 1.0);
}

function draw() {
  // 2. 배경색 지정
  // 매 프레임마다 배경을 다시 그려서 잔상을 지웁니다.
  // HSB 값으로 (색상 0, 채도 0, 명도 95) = 밝은 회색/베이지 느낌
  background(0, 0, 95);

  // --- 첫 번째 도형 그룹: 왼쪽의 푸른 사각형들 ---
  // sin 함수를 사용해 투명도를 0.4 ~ 0.8 사이로 부드럽게 반복 변경
  let alpha1 = map(sin(frameCount * 0.02), -1, 1, 0.4, 0.8);
  noStroke();
  fill(220, 80, 70, alpha1); // HSB (푸른 계열)
  rect(50, 80, 250, 250); // 큰 사각형

  // +1을 하여 다른 주기로 투명도를 변경
  let alpha2 = map(sin(frameCount * 0.02 + 1), -1, 1, 0.5, 0.9);
  fill(200, 70, 80, alpha2); // HSB (조금 더 하늘색 계열)
  rect(80, 50, 250, 250); // 겹쳐진 사각형


  // --- 두 번째 도형 그룹: 오른쪽의 붉은 원 ---
  // sin 함수를 사용해 크기를 180 ~ 220 사이로 반복 변경
  let circleSize = map(sin(frameCount * 0.03), -1, 1, 180, 220);
  // sin 함수를 사용해 색상을 붉은색(0) ~ 주황색(40) 사이로 반복 변경
  let circleHue = map(sin(frameCount * 0.025), -1, 1, 0, 40);
  
  stroke(0, 0, 100); // HSB (흰색)
  strokeWeight(5);
  fill(circleHue, 90, 90); // (채도 90, 명도 90)
  ellipse(450, 200, circleSize, circleSize); // 원


  // --- 세 번째 도형 그룹: 중앙을 가로지르는 노란 삼각형 ---
  // cos 함수를 사용해 위쪽 꼭짓점의 x좌표를 280 ~ 320 사이로 반복 변경
  let triX = map(cos(frameCount * 0.01), -1, 1, 280, 320);
  noStroke();
  fill(60, 90, 100); // HSB (노란색 계열)
  triangle(30, 380, 570, 380, triX, 50); // 삼각형


  // --- 네 번째 도형 그룹: 장식적인 선과 작은 원 ---
  // sin, cos 함수를 사용해 원의 중심이 작은 원을 그리며 돌도록 변경
  let smallX = 150 + cos(frameCount * 0.05) * 20;
  let smallY = 200 + sin(frameCount * 0.05) * 20;
  // random 함수를 사용해 선 굵기를 매 프레임 1~4 사이로 무작위 변경 (낙서 느낌)
  strokeWeight(random(1, 4));
  stroke(0, 0, 20); // HSB (어두운 회색)
  noFill();
  ellipse(smallX, smallY, 80, 80); // 빈 원

  // frameCount를 이용해 색상(Hue)값이 0~360 계속 반복되도록 변경 (무지개색)
  let lineHue = (frameCount * 0.5) % 360;
  stroke(lineHue, 100, 100); // (최대 채도, 최대 명도)
  strokeWeight(8);
  line(0, 390, 600, 390); // 캔버스 하단의 굵은 선
}

// 마우스를 클릭하면 10초간 GIF로 녹화 후 저장합니다.
function mousePressed() {
  // saveGif('myAbstractAnimation.gif', 10);
  // 위 코드를 아래와 같이 수정합니다.
  // 오류 방지를 위해 세 번째 인자로 빈 객체 {} 를 추가합니다.
  saveGif('myAbstractAnimation.gif', 10, {});
}