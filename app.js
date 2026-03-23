document.addEventListener('DOMContentLoaded', () => {
    const num1El = document.getElementById('num1');
    const num2El = document.getElementById('num2');
    const answerInput = document.getElementById('answer-input');
    const submitBtn = document.getElementById('submit-btn');
    const scoreEl = document.getElementById('score');
    const feedbackEl = document.getElementById('feedback');
    const questionContainer = document.getElementById('question-container');
    const comboBoard = document.getElementById('combo-board');
    const comboEl = document.getElementById('combo');

    let currentNum1 = 0;
    let currentNum2 = 0;
    let score = 0;
    let combo = 0;

    // Array of fun success messages
    const successMessages = [
        "🎉 우와! 천재 아니야? 🎉",
        "🌟 대박 정답! 🌟",
        "🚀 우주 최고구만! 🚀",
        "👑 구구단 마스터! 👑",
        "✨ 반짝반짝 참 잘했어요! ✨"
    ];

    // Array of fun failure messages
    const errorMessages = [
        "🤪 땡! 다시 한 번 생각해봐! 🤪",
        "😅 아깝다! 한 번 더! 😅",
        "🤔 음... 다시 계산해볼까? 🤔",
        "🐢 천천히 다시 해보자! 🐢"
    ];

    function generateQuestion() {
        // Generate random numbers between 2 and 9
        currentNum1 = Math.floor(Math.random() * 8) + 2;
        currentNum2 = Math.floor(Math.random() * 8) + 2;

        num1El.textContent = currentNum1;
        num2El.textContent = currentNum2;
        answerInput.value = '';
        answerInput.focus();
        
        // Remove animation classes
        questionContainer.classList.remove('shake', 'pop');
    }

    function createConfetti() {
        const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9ff3', '#0abde3'];
        for (let i = 0; i < 30; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.left = Math.random() * innerWidth + 'px';
            confetti.style.top = -50 + 'px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.zIndex = '1000';
            confetti.style.pointerEvents = 'none';
            document.body.appendChild(confetti);

            const animation = confetti.animate([
                { transform: `translate3d(0,0,0) rotate(0deg)`, opacity: 1 },
                { transform: `translate3d(${Math.random()*200 - 100}px, ${innerHeight}px, 0) rotate(${Math.random()*720}deg)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 1000,
                easing: 'cubic-bezier(.37,0,.63,1)'
            });

            animation.onfinish = () => confetti.remove();
        }
    }

    function checkAnswer() {
        const userAnswer = parseInt(answerInput.value);
        const correctAnswer = currentNum1 * currentNum2;

        if (isNaN(userAnswer)) {
            feedbackEl.textContent = "숫자를 입력해주세요! 😅";
            feedbackEl.className = 'feedback error';
            return;
        }

        if (userAnswer === correctAnswer) {
            // Correct Answer
            combo++;
            let pointsGained = 10 + (combo > 1 ? combo * 2 : 0);
            score += pointsGained;
            scoreEl.textContent = score;

            if (combo > 1) {
                comboBoard.style.display = 'inline-block';
                comboEl.textContent = combo;
            }

            const randMsg = successMessages[Math.floor(Math.random() * successMessages.length)];
            let msg = randMsg;
            if (combo >= 3) {
                 msg += ` (+${pointsGained}점, ${combo}연속!) 🔥`;
            } else {
                 msg += ` (+${pointsGained}점)`;
            }
            
            feedbackEl.textContent = msg;
            feedbackEl.className = 'feedback success';
            
            questionContainer.classList.remove('pop');
            void questionContainer.offsetWidth; // Trigger reflow
            questionContainer.classList.add('pop');

            createConfetti();

            // Next question after a short delay
            setTimeout(generateQuestion, 1200);
        } else {
            // Wrong Answer
            combo = 0;
            comboBoard.style.display = 'none';
            
            const randMsg = errorMessages[Math.floor(Math.random() * errorMessages.length)];
            feedbackEl.textContent = randMsg;
            feedbackEl.className = 'feedback error';
            
            questionContainer.classList.remove('shake');
            void questionContainer.offsetWidth; // Trigger reflow
            questionContainer.classList.add('shake');
            
            answerInput.value = '';
            answerInput.focus();
        }
    }

    submitBtn.addEventListener('click', checkAnswer);
    answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });

    // Start game
    generateQuestion();
});
