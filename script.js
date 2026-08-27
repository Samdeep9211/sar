/* =========================================
   SLIDE SYSTEM
========================================= */

let currentSlide = 0;

const slides =
    document.querySelectorAll(".slide");

const progressBar =
    document.getElementById("progressBar");

const counter =
    document.getElementById("counter");

const backBtn =
    document.getElementById("backBtn");

const nextBtn =
    document.getElementById("nextBtn");


function updateSlide(){

    slides.forEach((slide,index)=>{

        slide.classList.toggle(
            "active",
            index === currentSlide
        );

    });


    const percent =
        ((currentSlide + 1) / slides.length) * 100;

    progressBar.style.width =
        percent + "%";


    counter.textContent =
        `${currentSlide + 1} / ${slides.length}`;


    backBtn.style.display =
        currentSlide === 0
        ? "none"
        : "block";


    nextBtn.style.display =
        currentSlide === slides.length - 1
        ? "none"
        : "block";


    if(currentSlide === 4){
        loadQuiz();
    }
}


function nextSlide(){

    if(currentSlide < slides.length - 1){

        currentSlide++;

        updateSlide();
    }
}


function prevSlide(){

    if(currentSlide > 0){

        currentSlide--;

        updateSlide();
    }
}


/* =========================================
   FLOATING HEARTS
========================================= */

setInterval(()=>{

    const heart =
        document.createElement("div");

    heart.className = "heart";

    heart.textContent =
        ["💗","💖","✨","🌸","💕"]
        [Math.floor(Math.random()*5)];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    heart.style.fontSize =
        (15 + Math.random() * 18) + "px";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);

},700);


/* =========================================
   QUIZ GAME
========================================= */

const quiz = [

    {
        q:"Agar mood kharab ho toh kya better hai?",

        a:[
            "Music 🎧",
            "Aur zyada tension 😭",
            "Homework 📚",
            "Kuch bhi nahi"
        ],

        correct:0
    },

    {
        q:"Best friendship ingredient kya hai?",

        a:[
            "Trust 🤝",
            "Ego 😎",
            "Silence 🤐",
            "Drama 🎭"
        ],

        correct:0
    },

    {
        q:"Random conversation ka best result?",

        a:[
            "Hasi 😂",
            "Boring silence",
            "Argument",
            "Sleep"
        ],

        correct:0
    },

    {
        q:"Friend ko irritate karna kab allowed hai?",

        a:[
            "Kabhi nahi",
            "Thoda thoda 😂",
            "24/7",
            "Sirf Sunday"
        ],

        correct:1
    },

    {
        q:"Good friendship ka secret?",

        a:[
            "Respect + Fun 🫶",
            "Attitude",
            "Ignore",
            "Competition"
        ],

        correct:0
    }

];


let quizIndex = 0;
let quizScore = 0;
let quizLoaded = false;


function loadQuiz(){

    if(quizLoaded) return;

    quizLoaded = true;

    showQuestion();
}


function showQuestion(){

    const q = quiz[quizIndex];

    document.getElementById(
        "quizQuestion"
    ).textContent =
        `${quizIndex + 1}. ${q.q}`;


    const choices =
        document.getElementById(
            "quizChoices"
        );

    choices.innerHTML = "";


    q.a.forEach((answer,index)=>{

        const btn =
            document.createElement("button");

        btn.className = "choice";

        btn.textContent = answer;


        btn.onclick = ()=>{

            const all =
                document.querySelectorAll(
                    "#quizChoices .choice"
                );


            all.forEach(button=>{
                button.disabled = true;
            });


            if(index === q.correct){

                btn.classList.add("correct");

                quizScore++;

                document.getElementById(
                    "quizResult"
                ).textContent =
                    "Correct! 😎";

            }

            else{

                btn.classList.add("wrong");

                all[q.correct]
                    .classList.add("correct");

                document.getElementById(
                    "quizResult"
                ).textContent =
                    "Oops 😂";
            }


            document.getElementById(
                "quizScore"
            ).textContent =
                quizScore;


            setTimeout(()=>{

                quizIndex++;


                if(quizIndex < quiz.length){

                    document.getElementById(
                        "quizResult"
                    ).textContent = "";

                    showQuestion();

                }

                else{

                    document.getElementById(
                        "quizQuestion"
                    ).textContent =
                        "Quiz Complete! 🎉";


                    choices.innerHTML = "";


                    document.getElementById(
                        "quizResult"
                    ).textContent =
                        `Final Score: ${quizScore}/5 — ${
                            quizScore >= 4
                            ? "Friendship Expert 😎"
                            : "Thoda aur practice chahiye 😂"
                        }`;

                }

            },850);

        };


        choices.appendChild(btn);

    });

}


/* =========================================
   THIS OR THAT
========================================= */

function rapid(btn){

    document.querySelectorAll(
        ".rapid"
    ).forEach(button=>{

        button.classList.remove(
            "correct"
        );

    });


    btn.classList.add("correct");


    document.getElementById(
        "rapidResult"
    ).textContent =
        "Choice locked! 😎 Ab badalna allowed nahi hai.";
}


/* =========================================
   HONESTY GAME
========================================= */

function honesty(answer){

    const result =
        document.getElementById(
            "honestyResult"
        );


    if(answer === "khush"){

        result.textContent =
            "Ahaaa... pakdi gayi 😏😂";

    }

    else{

        result.textContent =
            "Theek hai, maan lete hain... फिलहाल 😂";
    }
}


/* =========================================
   MYSTERY BOX
========================================= */

const boxMessages = [

    "🎉 Congratulations! Tum officially cool friend ho.",

    "😂 Is box mein kuch nahi tha... bilkul tumhari planning ki tarah.",

    "🫶 Surprise! Friendship points +10."

];


function openBox(btn,index){

    if(
        btn.classList.contains("opened")
    ){
        return;
    }


    btn.classList.add("opened");

    btn.textContent =
        boxMessages[index];


    document.getElementById(
        "boxResult"
    ).textContent =
        "Mystery unlocked! 🎁";
}


/* =========================================
   GUESS THE VIBE
========================================= */

function vibe(btn,correct){

    document.querySelectorAll(
        ".slide.active .choice"
    ).forEach(button=>{

        button.classList.remove(
            "correct",
            "wrong"
        );

    });


    btn.classList.add(
        correct
        ? "correct"
        : "wrong"
    );


    document.getElementById(
        "vibeResult"
    ).textContent = correct

        ? "Exactly! Plan baad mein, masti pehle. 😂"

        : "Nice try... lekin friendship algorithm disagree karta hai. 😌";
}


/* =========================================
   RANDOM CHALLENGE
========================================= */

const challenges = [

    "Apne kisi friend ko bina reason 'Kya scene hai?' message karo. 😂",

    "30 seconds tak bina hase serious face maintain karo. 😐",

    "Apna favourite song lagao aur ek mini dance karo. 💃",

    "Kisi friend ko ek genuine compliment do. 🫶",

    "Aaj kisi ko unnecessarily irritate mat karo... difficult challenge hai. 😭",

    "Ek random funny selfie lo. 📸"

];


function challenge(){

    const random =
        challenges[
            Math.floor(
                Math.random() * challenges.length
            )
        ];


    document.getElementById(
        "challenge"
    ).textContent =
        random;
}


/* =========================================
   MOVIE GAME
========================================= */

function movie(answer){

    const result =
        document.getElementById(
            "movieResult"
        );


    const messages = {

        Comedy:
            "Obviously Comedy. Serious rehna humare bas ki baat nahi. 😂",

        Chaos:
            "Chaos? Bilkul accurate. 😂🔥",

        Adventure:
            "Adventure bhi chalega, bas plan mat banana. 😌",

        Everything:
            "Correct answer. Is friendship ko ek genre mein fit karna impossible hai. 😂"

    };


    result.textContent =
        messages[answer];
}


/* =========================================
   FINAL CONFETTI
========================================= */

function celebrate(){

    document.getElementById(
        "finalMessage"
    ).textContent =
        "Okay Sarita... ab officially smile karna compulsory hai. 😌💗";


    for(let i=0;i<130;i++){

        const c =
            document.createElement("div");

        c.className = "confetti";


        const colors = [

            "#ff4f9a",
            "#a78bfa",
            "#facc15",
            "#4ade80",
            "#60a5fa",
            "#fb7185"

        ];


        c.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        c.style.left =
            Math.random() * 100 + "vw";


        c.style.animationDelay =
            Math.random() * 1.5 + "s";


        c.style.transform =
            `rotate(${Math.random()*360}deg)`;


        document.body.appendChild(c);


        setTimeout(()=>{
            c.remove();
        },4500);

    }


    for(let i=0;i<25;i++){

        setTimeout(()=>{

            const heart =
                document.createElement("div");

            heart.className = "heart";

            heart.textContent = "💖";

            heart.style.left =
                Math.random() * 100 + "vw";

            heart.style.animationDuration =
                "4s";

            document.body.appendChild(heart);


            setTimeout(()=>{
                heart.remove();
            },4500);

        },i*100);

    }
}


/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener(
    "keydown",
    (e)=>{

        if(e.key === "ArrowRight"){
            nextSlide();
        }

        if(e.key === "ArrowLeft"){
            prevSlide();
        }

    }
);


/* START */

updateSlide();