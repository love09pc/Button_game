let timerId;
let timer = 0;
const stopwatch = document.getElementById("stopwatch");
let  hour, min, sec;

// 요소들 선택해서 변수에 담기
const txtres = document.getElementById('txtres') // 텍스트 결과 표시 div
const btn1 = document.getElementById('btn1') // 게임용 버튼
const btnclick1 = document.getElementById('btnclick1') // 튜토리얼 버튼
const btnclick2 = document.getElementById('btnclick2') // 시작 버튼

btn1.style.display = 'none' // 처음에 버튼 숨기기
btn2.style.display = 'none' // 게임 종료 버튼 숨기기

// 튜토리얼 버튼 눌렀을 때 실행
const first = () => {
    alert('버튼이 나타나면 누르세요!!') // 경고창 표시
}

// 시작 버튼 눌렀을 때 실행되는 타이머
const timeout = () => {
    btnclick1.style.display = 'none' // 튜토리얼 버튼 숨기기
    btnclick2.style.display = 'none' // 시작 버튼 숨기기
    let time = 3 // 카운트다운 시간 설정
    txtres.innerText = `${time}초 후 시작합니다.` // 화면에 표시
    time-- // 시간 감소
    const countdown = setInterval(() => {
        if (time > 0) {
            txtres.innerText = `${time}초 후 시작합니다.` // 시간 줄이면서 표시
            time--
        } else {
            clearInterval(countdown) // 카운트다운 종료
            txtres.innerText = '시작!' // 시작 메시지
            btn1.style.display = 'block' // 버튼 보이게 만들기
            btn2.style.display = 'block' // 게임 종료 버튼 보이게 만들기
            startTimer() // 타이머 시작
        }
        if(score == 30) { // 목표 점수 30점 달성 시
            stopTimer() // 목표 점수 도달 시 타이머 중지
        }
    }, 1000)
}

// 게임종료 버튼 누르면 btn1 숨기기
const toggleBtn1 = () => {
    if (btn1.style.display !== 'none') {
        btn1.style.display = 'none' // 버튼 숨김
    }
    txtres.innerText = '게임 종료!' // 최종 점수 표시
    alert(`${timer}초 동안 ${score}점 달성! 게임 종료!`) // 목표점수 달성 시 알림
    score = 0 // 점수 초기화
    btnclick1.style.display = 'block' // 튜토리얼 버튼 다시 보이기
    btnclick2.style.display = 'block' // 시작 버튼 다시 보이기
    btn2.style.display = 'none' // 게임 종료 버튼 숨기기
    resetTimer() // 타이머 초기화
}

// 버튼 움직일 수 있는 영역 선택
const playBox = document.querySelector('fieldset')

let score = 0 // 점수 초기화
// 버튼을 랜덤 위치로 이동시키는 함수
const random = () => {
const rect = playBox.getBoundingClientRect()  // playBox 크기와 위치
const btnWidth = btn1.offsetWidth // 버튼 너비
const btnHeight = btn1.offsetHeight // 버튼 높이

// 버튼 위치 최대값 (playBox 안에 완전히 들어가도록)
const maxX = rect.width - (btnWidth + 50) // 50px 여유 공간
const maxY = rect.height - (btnHeight + 50) // 50px 여유 공간

// 랜덤 위치 생성 (0 ~ maxX, 0 ~ maxY)
const ButtonX = Math.floor(Math.random() * (maxX + 1))
const ButtonY = Math.floor(Math.random() * (maxY + 1))

btn1.style.position = 'absolute'
btn1.style.left = `${ButtonX}px` // 버튼 위치 설정
btn1.style.top = `${ButtonY}px` // 버튼 위치 설정
score++ // 점수 증가
 txtres.innerText = '점수: ' + score + '점' // 현재 점수 표시
 
// 목표 점수 30점 달성 시
if(score == 30) {
btn1.style.display = 'none' // 버튼 숨김
txtres.innerText = '축하합니다!' + score + '점 달성!' // 최종 점수 표시
stopTimer() // 타이머 중지
    }
}

printTime = () => {
    timer++;
    stopwatch.innerText = getTimeFormatString();
}

//시계 시작 - 재귀호출로 반복실행
startTimer = () => {
    printTime();
    timerId = setTimeout(startTimer, 1000);
}

//시계 중지
stopTimer = () => {
        clearTimeout(timerId);
}

// 시계 초기화
resetTimer = () => {
    stopTimer()
    stopwatch.innerText = "00:00:00";
    timer = 0;
}

// 시간(int)을 시, 분, 초 문자열로 변환
getTimeFormatString = () => {
    hour = parseInt(String(timer / (60 * 60)));
    min = parseInt(String((timer - (hour * 60 * 60)) / 60));
    sec = timer % 60;

    return String(hour).padStart(2, '0') + ":" + String(min).padStart(2, '0') + ":" + String(sec).padStart(2, '0');
}



// 이벤트 리스너 연결
btnclick1.addEventListener('click', first) // 튜토리얼 버튼 클릭 시 first 함수 실행
btnclick2.addEventListener('click', timeout) // 시작 버튼 클릭 시 timeout 실행
btn1.addEventListener('click', random) // 게임용 버튼 클릭 시 위치 이동