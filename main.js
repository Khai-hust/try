// khi for mà gán button : chạy nhanh nên có thể khi mình click 2 lần liên tiếp thì sẽ ko phải i=1;i=2 với tốc độ của mình thì là i=1;i=1000000===> phải lưu lại vào mảng
//==> mấy cái button reset khổ vc    : phải lưu lại vào mảng đấy

// if trong thời gian reset ý : phải cho busy = true : khi thực hiện hàm sau n(s) : mới thực sự busy=false

let body = document.querySelector(".body");
// máy tính
let buttonMain1 = document.querySelectorAll(".main1__calculator--button");
let inputMain1 = document.querySelector(".main1__input");
let duPhong;
function simpleCalc(str) {
  return new Function(`return ${str}`)();
}
for (let i = 0; i <= 18; i += 1) {
  buttonMain1[i].addEventListener("click", function () {
    if (buttonMain1[i].textContent == "=") {
      inputMain1.value = simpleCalc(inputMain1.value);
      duPhong = inputMain1.value;
    } else if (
      buttonMain1[i].textContent != "AC" &&
      buttonMain1[i].textContent != "Ans" &&
      buttonMain1[i].textContent != "÷"
    ) {
      inputMain1.value += buttonMain1[i].textContent;
    } else if (buttonMain1[i].textContent == "÷") {
      inputMain1.value += "/";
    } else if (buttonMain1[i].textContent == "AC") {
      inputMain1.value = " ";
    } else {
      inputMain1.value = duPhong;
    }
  });
}
// đồng hồ đếm ngược
let timeMain1 = document.querySelector(".main1__time");
let formMain1 = document.querySelector(".main1__time--form");
let inputTimeMain1 = document.querySelector(".main1__time--input");
let iconTimeMain1 = document.querySelector(".main1__time--icon");
let bien;
let dem;
let sumTime;
function demNguoc(s) {
  bien = setInterval(function () {
    let phut = String(Math.floor(s / 60)).padStart(2, "0");
    let giay = String(s % 60).padStart(2, "0");
    timeMain1.textContent = phut + ":" + giay;
    if (s == 0) {
      clearInterval(bien);
    }
    s -= 1;
  }, 1000);
}
formMain1.addEventListener("submit", function (e) {
  dem = 1;
  e.preventDefault();
  clearInterval(bien);
  if (
    parseInt(inputTimeMain1.value) <= 60 &&
    parseInt(inputTimeMain1.value) >= 1
  ) {
    demNguoc(parseInt(inputTimeMain1.value * 60));
  }
  iconTimeMain1.addEventListener("click", function () {
    if (dem % 2 != 0) {
      timeMain1.textContent = timeMain1.textContent;
      clearInterval(bien);
    } else {
      sumTime =
        parseInt(timeMain1.textContent.slice(0, 2)) * 60 +
        parseInt(timeMain1.textContent.slice(3, 5));
      demNguoc(sumTime);
    }
    dem += 1;
  });
});
// thay đổi màu nền
let btnM2 = document.querySelector(".main2__background--button");
let bgcM2 = document.querySelector(".main2__background");
let h3VaM2 = document.querySelector(".main2__background--color");
function randomRGB() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  h3VaM2.textContent = "rgb(" + r + "," + g + "," + b + ")";
  return `rgb(${r}, ${g}, ${b})`;
}
btnM2.addEventListener("click", function () {
  bgcM2.style.backgroundColor = randomRGB();
});
// quiz câu hỏi
class quiz {
  constructor(question, answer1, answer2, answer3, answer4, trueAnswer) {
    this.question = question;
    this.answer1 = answer1;
    this.answer2 = answer2;
    this.answer3 = answer3;
    this.answer4 = answer4;
    this.trueAnswer = trueAnswer;
  }
}
const quiz1 = new quiz(
  "Con gì không bao giờ ngủ?",
  "Chó",
  "Cá",
  "Gà",
  "Rùa",
  "Cá"
);
const quiz2 = new quiz(
  "Cái gì càng để lâu càng nhẹ đi?",
  "Bóng bay",
  "Bánh mì",
  "Nước",
  "Đồng hồ",
  "Bóng bay"
);
const quiz3 = new quiz(
  "Thứ gì đi lên nhưng không bao giờ xuống?",
  "Cầu thang",
  "Tuổi tác",
  "Thang máy",
  "Nhiệt độ",
  "Tuổi tác"
);
const quiz4 = new quiz(
  "Cái gì luôn đến nhưng không bao giờ tới?",
  "Ngày mai",
  "Tàu hỏa",
  "Thời gian",
  "Giấc mơ",
  "Ngày mai"
);
const quiz5 = new quiz(
  "Con gì vừa cười vừa khóc?",
  "Trẻ con",
  "Mặt cười",
  "Mặt trăng",
  "Tắc kè hoa",
  "Mặt cười"
);
const quiz6 = new quiz(
  "Cái gì có thể bay nhưng không có cánh?",
  "Máy bay",
  "Thời gian",
  "Bóng bay",
  "Chim",
  "Bóng bay"
);
const quiz7 = new quiz(
  "Thứ gì càng lấy đi càng nhiều?",
  "Hố",
  "Tiền",
  "Nước",
  "Thời gian",
  "Hố"
);
const quiz8 = new quiz(
  "Cái gì luôn đứng nhưng không đi?",
  "Người",
  "Cây",
  "Đồng hồ",
  "Bức tường",
  "Cây"
);
const quiz9 = new quiz(
  "Thứ gì bạn càng lấy đi thì càng lớn?",
  "Hố",
  "Bánh",
  "Túi",
  "Bong bóng",
  "Hố"
);
const quiz10 = new quiz(
  "Cái gì luôn chạy nhưng không bao giờ mệt?",
  "Đồng hồ",
  "Nước",
  "Thời gian",
  "Máy bay",
  "Thời gian"
);
const quizzes = [
  quiz1,
  quiz2,
  quiz3,
  quiz4,
  quiz5,
  quiz6,
  quiz7,
  quiz8,
  quiz9,
  quiz10,
];
let boxM2 = document.querySelector(".main2__quiz--box");
let questionList = [];
let bien1 = 0;
for (let i = 0; i < 10; i += 2) {
  if ((i + 1) % 2 == 1) {
    let questionListChild = document.createElement("div");
    questionListChild.classList.add("main2__quiz--box--s");
    questionListChild.style.display = "flex";
    boxM2.append(questionListChild);
    let box;
    for (let j = bien1; j < Math.ceil((i + 1) / 2) * 2; j += 1) {
      box = document.createElement("div");
      box.classList.add("main2__box");
      h3M2 = document.createElement("h3");
      h3M2.textContent = quizzes[j].question;
      buttonM21 = document.createElement("button");
      buttonM22 = document.createElement("button");
      buttonM23 = document.createElement("button");
      buttonM24 = document.createElement("button");
      buttonM21.textContent = quizzes[j].answer1;
      buttonM22.textContent = quizzes[j].answer2;
      buttonM23.textContent = quizzes[j].answer3;
      buttonM24.textContent = quizzes[j].answer4;
      buttonM21.classList.add("main2__button--quiz");
      buttonM22.classList.add("main2__button--quiz");
      buttonM23.classList.add("main2__button--quiz");
      buttonM24.classList.add("main2__button--quiz");
      box.append(h3M2, buttonM21, buttonM22, buttonM23, buttonM24);
      questionListChild.append(box);
    }
    bien1 = Math.ceil((i + 1) / 2) * 2;
  }
}
let j = 0;
for (let i = 0; i < 5; i += 1) {
  if (i == j) {
    boxM2.children[i].style.width = "100%";
  } else {
    boxM2.children[i].style.display = "none";
  }
}
let backM2 = document.querySelector(".main2__back");
let nextM2 = document.querySelector(".main2__next");
nextM2.addEventListener("click", function () {
  j += 1;
  if (j > 4) j = 0;
  for (let i = 0; i < 5; i += 1) {
    if (i == j) {
      boxM2.children[i].style.display = "flex";
      boxM2.children[i].style.width = "100%";
    } else {
      boxM2.children[i].style.display = "none";
    }
  }
});
backM2.addEventListener("click", function () {
  j -= 1;
  if (j < 0) j = 4;
  for (let i = 0; i < 5; i += 1) {
    if (i == j) {
      boxM2.children[i].style.display = "flex";
      boxM2.children[i].style.width = "100%";
    } else {
      boxM2.children[i].style.display = "none";
    }
  }
});
let buttonM2 = document.querySelectorAll(".main2__button--quiz");
let buttonM2Main = document.querySelector(".main2__submit");
for (let i = 0; i < buttonM2.length; i += 1) {
  buttonM2[i].addEventListener("click", function () {
    buttonM2[i].style.backgroundColor =
      buttonM2[i].style.backgroundColor == "azure" ? "#6fd372ff" : "azure";
  });
}
let score = 0;
let gianLan;
let demCau;
let check;
let main2Quiz = document.querySelector(".main2__quiz");
let btnM2Back;
let quizOverlay;
buttonM2Main.addEventListener("click", function () {
  gianLan = 0;
  demCau = 0;
  for (let i = 0; i < 5; i += 1) {
    for (let j = 0; j < 2; j += 1) {
      if (j == 0) {
        check = boxM2.children[i].firstChild.firstChild;
      } else {
        check = boxM2.children[i].firstChild.nextSibling.firstChild;
      }
      do {
        console.log(check);
        demCau += 1;
        if (demCau == 5) break;
        if (check.style.backgroundColor == "rgb(111, 211, 114)") {
          gianLan += 1;
          if (check.textContent == quizzes[i * 2 + j].trueAnswer) {
            score += 1;
            console.log(check.textContent);
          }
        }
      } while ((check = check.nextSibling));
    }
  }

  quizOverlay = document.createElement("div");
  btnM2Back = document.createElement("button");
  btnM2Back.textContent = "Back";
  quizOverlay.textContent = "Điểm của bạn là : " + score + "/10";
  quizOverlay.style.fontFamily = "'Luckiest Guy', cursive";
  quizOverlay.style.fontSize = "30px";
  quizOverlay.classList.add("quiz__overlay");
  quizOverlay.append(btnM2Back);
  main2Quiz.style.position = "relative";
  main2Quiz.append(quizOverlay);
  console.log(score);
  btnM2Back.addEventListener("click", function () {
    quizOverlay.style.display = "none";
    score = 0;
  });
});
// cờ caro
let X = document.querySelector(".main3__first--player");
let O = document.querySelector(".main3__second--player");
baGiay = document.querySelector(".main3__alert--3s");
let btnM3 = document.querySelectorAll(".main3__button");
let tySo = document.querySelector(".main3__score");
let a = [
  [-1, -2, -3],
  [-6, -5, -4],
  [-7, -8, -9],
];
let kq1 = 0;
let kq2 = 0;
let runM3;
let firstChoice;
X.addEventListener("click", function () {
  firstChoice = "X";
  X.style.backgroundColor = "red";
});
O.addEventListener("click", function () {
  firstChoice = "O";
  O.style.backgroundColor = "red";
});
let checkOF;
runM3 = 0;
for (let i = 0; i < 9; i += 1) {
  btnM3[i].addEventListener("click", function () {
    if (btnM3[i].textContent == "X" || btnM3[i].textContent == "O") {
      return;
    }
    if (firstChoice == "X") checkOF = 0;
    else checkOF = 1;
    if (runM3 % 2 == checkOF) {
      btnM3[i].textContent = "X";
      runM3 += 1;
      a[Math.floor(i / 3)][i - Math.floor(i / 3) * 3] = 0;
    } else {
      btnM3[i].textContent = "O";
      runM3 += 1;
      a[Math.floor(i / 3)][i - Math.floor(i / 3) * 3] = 1;
    }
    for (let u = 0; u < 3; u += 1) {
      if (a[u][0] == a[u][1] && a[u][1] == a[u][2]) {
        if (a[u][0] == 0) {
          kq1 += 1;
          tySo.textContent = kq1 + ":" + kq2;
          return tySo;
        } else {
          kq2 += 1;
          tySo.textContent = kq1 + ":" + kq2;
          return tySo;
        }
      }
    }
    for (let u = 0; u < 3; u += 1) {
      if (a[0][u] == a[1][u] && a[1][u] == a[2][u]) {
        if (a[0][u] == 0) {
          kq1 += 1;
          tySo.textContent = kq1 + ":" + kq2;
          return tySo;
        } else {
          kq2 += 1;
          tySo.textContent = kq1 + ":" + kq2;
          return tySo;
        }
      }
    }
    if (a[0][0] == a[1][1] && a[1][1] == a[2][2]) {
      if (a[0][0] == 0) {
        kq1 += 1;
        tySo.textContent = kq1 + ":" + kq2;
        return tySo;
      } else {
        kq2 += 1;
        tySo.textContent = kq1 + ":" + kq2;
        return tySo;
      }
    }
    if (a[2][0] == a[1][1] && a[1][1] == a[0][2]) {
      if (a[2][0] == 0) {
        kq1 += 1;
        tySo.textContent = kq1 + ":" + kq2;
        return tySo;
      } else {
        kq2 += 1;
        tySo.textContent = kq1 + ":" + kq2;
        return tySo;
      }
    }
  });
}
let reset = document.querySelector(".main3__reset");
reset.addEventListener("click", function () {
  for (let i = 0; i < 9; i += 1) {
    btnM3[i].textContent = "";
    checkOF = 0;
    runM3 = 0;
    a = [
      [-1, -2, -3],
      [-6, -5, -4],
      [-7, -8, -9],
    ];
    X.style.backgroundColor = "rgb(83, 183, 86)";
    O.style.backgroundColor = "rgb(83, 183, 86)";
  }
});
// chơi lật thẻ
let aC = [
  "#8C33FF",
  "#FF3333",
  "#33FF33",
  "#3333FF",
  "#FF33FF",
  "#FFFF33",
  "#33FFFF",
  "#FF6633",
  "#66FF33",
  "#3366FF",
  "#FF33CC",
  "#33FF99",
  "#99FF33",
  "#33CCFF",
  "#CC33FF",
  "#FF9933",
  "#33FFCC",
  "#FF3399",
  "#FF3333",
  "#33FF66",
  "#FF3366",
  "#33FF00",
  "#FF6600",
  "#00FFCC",
  "#CC00FF",
  "#0066FF",
  "#66FF00",
  "#FF0066",
  "#00FF66",
  "#6600FF",
  "#00FF00",
  "#FF0000",
  "#0000FF",
  "#FFA500",
  "#FF4500",
  "#40E0D0",
  "#DA70D6",
  "#ADFF2F",
  "#FF1493",
  "#FFD700",
  "#00CED1",
  "#BA55D3",
  "#7FFF00",
  "#FF69B4",
  "#FFB6C1",
  "#20B2AA",
  "#9932CC",
  "#00FA9A",
  "#DC143C",
  "#4169E1",
  "#8A2BE2",
  "#3CB371",
  "#F08080",
  "#1E90FF",
  "#B22222",
  "#008080",
  "#708090",
  "#C71585",
  "#6B8E23",
];
let bC = [
  "#8C33FF",
  "#FF3333",
  "#33FF33",
  "#3333FF",
  "#FF33FF",
  "#FFFF33",
  "#33FFFF",
  "#FF6633",
  "#66FF33",
  "#3366FF",
  "#FF33CC",
  "#33FF99",
  "#99FF33",
  "#33CCFF",
  "#CC33FF",
  "#FF9933",
  "#33FFCC",
  "#FF3399",
  "#FF3333",
  "#33FF66",
  "#FF3366",
  "#33FF00",
  "#FF6600",
  "#00FFCC",
  "#CC00FF",
  "#0066FF",
  "#66FF00",
  "#FF0066",
  "#00FF66",
  "#6600FF",
  "#00FF00",
  "#FF0000",
  "#0000FF",
  "#FFA500",
  "#FF4500",
  "#40E0D0",
  "#DA70D6",
  "#ADFF2F",
  "#FF1493",
  "#FFD700",
  "#00CED1",
  "#BA55D3",
  "#7FFF00",
  "#FF69B4",
  "#FFB6C1",
  "#20B2AA",
  "#9932CC",
  "#00FA9A",
  "#DC143C",
  "#4169E1",
  "#8A2BE2",
  "#3CB371",
  "#F08080",
  "#1E90FF",
  "#B22222",
  "#008080",
  "#708090",
  "#C71585",
  "#6B8E23",
];

let mangIndex = [];
let mangCheck = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
for (let i = 17; i < 136; i += 1) {
  mangIndex.push(i);
}
let n,
  demC = 0;
let n1 = 0;
let lenMang = 136;
let lenA;
let lenB;
let btnFather = document.querySelector(".main4__button");
for (let i = 0; i < 136; i += 1) {
  let btnM4 = document.createElement("button");
  btnM4.style.width = "70px";
  btnM4.style.height = "70px";

  btnM4.style.backgroundColor = "#bfd8e9";
  btnM4.style.color = "white";
  btnM4.style.border = "2px solid #3f8abd";
  btnM4.classList.add("main4__button--children");
  btnFather.append(btnM4);
}
let imgM4 = document.createElement("img");
btn4Class = document.querySelectorAll(".main4__button--children");
btn4Class[0].textContent = "Trò";
btn4Class[1].textContent = "chơi";
btn4Class[2].textContent = "Lật";
btn4Class[3].textContent = "Thẻ";
btn4Class[3].style.fontSize = "25px";
btn4Class[16].textContent = "Res";
btn4Class[16].style.fontSize = "25px";
btn4Class[2].style.fontSize = "25px";
btn4Class[1].style.fontSize = "25px";
btn4Class[0].style.fontSize = "25px";
demC = 0;
let demStrong = 0;
let indexFather = [];
while (demC < 59 * 2) {
  while (true) {
    n = Math.floor(Math.random() * lenMang);
    if (mangCheck.includes(n) == false) {
      mangCheck.push(n);
      break;
    }
  }
  indexFather.push(n);
  demC += 1;
}
let strongM4 = document.querySelector(".main4__strong");
let colorCheck;
let arrayCheck = [];
let diem = 0;
let latThe = [];
let abC = [...aC, ...bC];
let busy = false;
for (let i = 0; i < 59 * 2; i += 1) {
  btn4Class[indexFather[i]].addEventListener("click", function () {
    if (busy) return;
    if (
      window.getComputedStyle(btn4Class[indexFather[i]]).backgroundColor ==
      "rgb(191, 216, 233)"
    ) {
      btn4Class[indexFather[i]].style.backgroundColor = abC[i];
      colorCheck = abC[i];
      latThe.push({ color: abC[i], index: indexFather[i] });
      if (latThe.length === 2) {
        if (latThe[0].color === latThe[1].color) {
          diem += 1;
          latThe = [];
          strongM4.textContent = diem;
        } else {
          busy = true;
          setTimeout(function () {
            btn4Class[latThe[0].index].style.backgroundColor = "#bfd8e9";
            btn4Class[latThe[1].index].style.backgroundColor = "#bfd8e9";
            latThe = [];
            busy = false;
          }, 2000);
        }
      }
    }
  });
}
let demSClick = 0;
let main4Revoke = document.querySelector(".main4__revoke");
main4Revoke.addEventListener("click", function () {
  if (demSClick % 2 == 0) btnFather.style.display = "none";
  else {
    btnFather.style.display = "grid";
  }
  demSClick += 1;
});
