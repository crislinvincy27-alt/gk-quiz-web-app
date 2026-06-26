const quizData = [
{
question:"Which is the largest ocean in the world?",
options:["Atlantic Ocean","Indian Ocean","Pacific Ocean","Arctic Ocean"],
answer:"Pacific Ocean"
},
{
question:"What is the capital of Japan?",
options:["Seoul","Tokyo","Beijing","Bangkok"],
answer:"Tokyo"
},
{
question:"Which planet is known as the Red Planet?",
options:["Earth","Mars","Venus","Jupiter"],
answer:"Mars"
},
{
question:"Who invented the telephone?",
options:["Thomas Edison","Alexander Graham Bell","Newton","Tesla"],
answer:"Alexander Graham Bell"
},
{
question:"Which is the national animal of India?",
options:["Tiger","Lion","Elephant","Leopard"],
answer:"Tiger"
},
{
question:"How many continents are there?",
options:["5","6","7","8"],
answer:"7"
},
{
question:"Which gas do plants absorb?",
options:["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"],
answer:"Carbon Dioxide"
},
{
question:"Which is the tallest mountain?",
options:["K2","Everest","Kilimanjaro","Alps"],
answer:"Everest"
},
{
question:"Which country has the largest population?",
options:["India","USA","China","Russia"],
answer:"India"
},
{
question:"Which is the fastest land animal?",
options:["Lion","Tiger","Horse","Cheetah"],
answer:"Cheetah"
}
];

let currentQuestion=0;
let score=0;

const question=document.getElementById("question");
const options=document.getElementById("options");
const nextBtn=document.getElementById("nextBtn");
const scoreText=document.getElementById("score");
const progress=document.getElementById("progress");
const emoji=document.getElementById("emojiEffect");
const qno=document.getElementById("question-number");

function loadQuestion(){

nextBtn.style.display="none";

emoji.innerHTML="";

question.innerHTML=quizData[currentQuestion].question;

qno.innerHTML=`Question ${currentQuestion+1} / ${quizData.length}`;

progress.style.width=((currentQuestion)/quizData.length)*100+"%";

options.innerHTML="";

quizData[currentQuestion].options.forEach(option=>{

const btn=document.createElement("button");

btn.className="option";

btn.innerHTML=option;

btn.onclick=()=>checkAnswer(btn,option);

options.appendChild(btn);

});

}

loadQuestion();
function checkAnswer(button, selected) {

const buttons = document.querySelectorAll(".option");
buttons.forEach(btn => btn.disabled = true);

if (selected === quizData[currentQuestion].answer) {
    score++;
    button.style.background = "#4CAF50";
    button.style.color = "white";
    emoji.innerHTML = "🎉 Correct Answer!";
} else {
    button.style.background = "#f44336";
    button.style.color = "white";
    emoji.innerHTML = "❌ Wrong Answer!";
}

nextBtn.style.display = "block";
}

nextBtn.onclick = function () {

currentQuestion++;

if (currentQuestion < quizData.length) {

loadQuestion();

} else {

progress.style.width = "100%";

question.innerHTML = "🏆 Quiz Completed!";

options.innerHTML = "";

emoji.innerHTML = "🎉 Great Job!";

scoreText.innerHTML =
`Your Score: ${score} / ${quizData.length}<br><br>
<button onclick="location.reload()">🔄 Restart Quiz</button>`;

nextBtn.style.display = "none";

}

};