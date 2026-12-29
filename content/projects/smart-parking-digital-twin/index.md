---
title: 스마트 주차 디지털 트윈
category: bim
year: 2020
summary: 3D 프린팅한 주차장 모형의 조도센서 값을 Arduino로 읽어, 주차 여부를 Unreal Engine 화면에 실시간으로 보여주는 디지털 트윈.
type: 디지털 트윈 · 공모전
role: 제작 전체 — 모델링, 3D 프린팅, Arduino 회로·코드, Unreal Engine Blueprint, 시연 영상
award: CDE DX Awards 2020 장려상
tools: [Rhino, Unreal Engine 4, UE4Duino, Arduino, Cubicreator3, 3D Printer]
captions:
  cover.png: 개념도 — 모형에 차를 놓으면 디지털 주차장의 같은 자리에도 차가 나타난다
links:
  시연 영상: https://www.youtube.com/watch?v=bftu3PV_Dqo
---

2020년 2학기 3차원건축정보기술 수업의 학기말 프로젝트로 만들고, 한국CDE학회의 CDE DX Awards 2020 CDE 컨텐츠 부문에 '스마트 주차 관리를 위한 주차정보 실시간 확인 디지털 트윈 구축안'이라는 제목으로 출품해 장려상을 받은 작품이다.

주차장에서 빈자리를 찾아 맴도는 불편을 줄이려면 어느 자리가 비었는지 바로 알 수 있어야 한다. 그래서 실제 주차장을 대신할 작은 모형을 만들고, 모형의 주차 상태가 디지털 주차장에 똑같이 나타나게 했다.

## 작동 모습

모형의 빈자리에 차를 놓으면 화면 속 같은 자리에 주황색 차가 나타나고, 차를 빼면 사라진다. 모형의 LED도 함께 바뀌어, 빈자리는 켜지고 주차된 자리는 꺼진다. 시연에서는 한 자리의 센서를 Unreal Engine에 연결했다.

![차를 놓았을 때(왼쪽)와 뺐을 때(오른쪽) — 화면의 주황색 차와 모형의 LED가 함께 바뀐다](demo-model.jpg)

![전체 구성 — Arduino와 연결한 주차장 모형(앞)과 Unreal Engine 화면(뒤)](final.jpg)

## 전체 흐름

Rhino로 만든 모델 하나를 두 갈래로 썼다. STL로 변환한 모델은 3D 프린터로 출력해 현실의 주차장이 되고, FBX로 변환한 모델은 Unreal Engine으로 옮겨 디지털 주차장이 된다. 둘 사이는 Arduino가 잇는다.

![Rhino 모델이 실물 모형과 디지털 주차장으로 나뉘고, Arduino로 다시 연결되는 흐름](workflow.png)

## 모형 제작

바닥판, 주차선, 자동차를 파트별로 나눠 출력한 뒤 조립했다. 바닥판의 주차 자리마다 센서가 들어갈 구멍을 두었다.

![Rhino 모델(왼쪽)과 출력용으로 나눈 파트(오른쪽)](modeling.jpg)

![출력 후 조립한 모형(왼쪽)과 Arduino에 연결한 모습(오른쪽)](model-arduino.jpg)

## 주차 여부 감지

주차 자리 아래에 조도센서를 두었다. 센서가 가려지면 차가 있는 자리, 가려지지 않으면 빈자리로 판단한다. 브레드보드에서 센서를 손으로 가려 보며 LED가 꺼지는지 확인했다.

![조도센서 테스트 — 센서를 가리기 전(왼쪽)과 가린 후(오른쪽)](sensor-test.jpg)

Arduino는 센서 값을 읽어 LED 밝기를 바꾸고, 같은 값을 0.1초 간격으로 시리얼 포트에 보낸다. 핵심 부분은 다음과 같다.

```cpp
sensorValue = analogRead(analogInPin);
analogWrite(led, 255 - sensorValue / 4);
Serial.print(sensorValue);
Serial.print("\n");
delay(100);
```

## Unreal Engine과 연결

Unreal Engine이 Arduino를 인식하도록 UE4Duino 플러그인을 쓰고, 동작은 Blueprint로 작성했다.

실행하면 시리얼 포트를 열고, 끝나면 포트를 닫는다.

![Blueprint — 시리얼 포트 열기와 닫기](blueprint-serial.jpg)

실행 중에는 센서 값을 계속 읽어 기준값과 비교한다. 기준값 이상이면 자동차를 제자리에 두고, 아니면 바닥 아래로 내려 보이지 않게 한다.

![Blueprint — 센서 값을 기준값과 비교해 자동차 위치를 바꾸는 부분](blueprint-tick.jpg)

## 제작 기간

제작에는 약 4일이 걸렸다. 모델링과 출력에 하루, 조립과 Arduino 연결에 하루, Blueprint 작성에 이틀을 썼다.

## 확장 방향

실시간 주차 데이터가 쌓이면 빈자리 수, 입구에서 가장 가까운 자리, 경로 안내, 혼잡도까지 보여줄 수 있다. 보행자와 운행 중인 차량도 함께 표시하면 주차장 안전 관리에도 쓸 수 있다고 제안했다.
