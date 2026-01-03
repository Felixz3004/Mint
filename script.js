const questions = [
  {
    q: "รักสมาร์ท 💕 หรือ เงิน 1 ล้านบาท 💸",
    c: ["รักสมาร์ท", "เงิน 1 ล้าน"]
  },
  {
    q: "โทรหาสมาร์ท 📞 หรือ พิมพ์ 📱",
    c: ["โทร", "พิมพ์"]
  },
  {
    q: "ทะเล 🌊 หรือ ภูเขา ⛰️",
    c: ["ทะเล", "ภูเขา"]
  },
  {
    q: "หวานทุกวัน 🍭 หรือ ทะเลาะทุกวัน 😆",
    c: ["หวานทุกวัน", "ทะเลาะทุกวัน"]
  },
  {
    q: "มิ้นอ้วน 😠 หรือ มิ้นเตี้ย 🤐",
    c: ["อ้วน", "เตี้ย"]
  }
];

let current;

function nextQuestion() {
  current = questions[Math.floor(Math.random() * questions.length)];
  document.getElementById("question").innerText = current.q;
  document.getElementById("choice1").innerText = current.c[0];
  document.getElementById("choice2").innerText = current.c[1];
  document.getElementById("result").innerText = "";
}

function choose(index) {
  document.getElementById("result").innerText =
    "มิ้นเลือก: " + current.c[index] + " 😄";
}

// เริ่มเกมอัตโนมัติ
nextQuestion();
