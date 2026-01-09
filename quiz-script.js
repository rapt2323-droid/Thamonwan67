let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; // Store user selected index

// Get params from URL
const urlParams = new URLSearchParams(window.location.search);
const quizType = urlParams.get('type'); // 'midterm' or 'final'

document.addEventListener('DOMContentLoaded', () => {
    loadQuiz(quizType);
});

function loadQuiz(type) {
    if (type === 'midterm') {
        currentQuiz = quizData.midterm;
        document.getElementById('quiz-title').innerText = "แบบทดสอบกลางภาค (20 ข้อ) - ภาคเรียนที่ 1";
    } else if (type === 'final') {
        currentQuiz = quizData.final;
        document.getElementById('quiz-title').innerText = "แบบทดสอบปลายภาค (40 ข้อ) - ภาคเรียนที่ 1";
    } else if (type === 'midterm2') {
        currentQuiz = quizData.midterm2;
        document.getElementById('quiz-title').innerText = "แบบทดสอบกลางภาค (20 ข้อ) - ภาคเรียนที่ 2";
    } else if (type === 'final2') {
        currentQuiz = quizData.final2;
        document.getElementById('quiz-title').innerText = "แบบทดสอบปลายภาค (40 ข้อ) - ภาคเรียนที่ 2";
    } else {
        alert("ไม่พบข้อมูลแบบทดสอบ");
        return;
    }

    renderQuestion();
}

function renderQuestion() {
    const container = document.getElementById('question-container');
    const q = currentQuiz[currentQuestionIndex];

    // Progress
    document.getElementById('progress-text').innerText = `ข้อที่ ${currentQuestionIndex + 1} / ${currentQuiz.length}`;
    const progressPercent = ((currentQuestionIndex) / currentQuiz.length) * 100;
    document.getElementById('progress-bar-inner').style.width = `${progressPercent}%`;

    // Question
    let html = `
        <div class="question-box animate-fade">
            <h3>${currentQuestionIndex + 1}. ${q.q}</h3>
            <div class="choices-grid">
    `;

    q.choices.forEach((choice, index) => {
        html += `<button class="choice-btn" onclick="checkAnswer(${index}, this)">${choice}</button>`;
    });

    html += `</div>
        <div class="next-btn-container">
            <button id="next-btn" class="next-btn" onclick="nextQuestion()">ข้อถัดไป ➜</button>
        </div>
    </div>`;
    container.innerHTML = html;
}

function checkAnswer(selectedIndex, btnElement) {
    // Prevent double clicking
    const buttons = document.querySelectorAll('.choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    const correctIndex = currentQuiz[currentQuestionIndex].a;

    // Visual feedback
    if (selectedIndex === correctIndex) {
        btnElement.classList.add('correct');
        score++;
    } else {
        btnElement.classList.add('wrong');
        // Show correct answer
        buttons[correctIndex].classList.add('correct-show');
    }

    // Show Next Button
    document.getElementById('next-btn').style.display = 'block';
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuiz.length) {
        renderQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const container = document.getElementById('quiz-wrapper');
    const percentage = (score / currentQuiz.length) * 100;
    let message = "";
    let emoji = "";

    if (percentage >= 80) { message = "ยอดเยี่ยมมาก! 🌟"; emoji = "🏆"; }
    else if (percentage >= 50) { message = "ทำได้ดี! 👍"; emoji = "🙂"; }
    else { message = "พยายามอีกนิดนะ! ✌️"; emoji = "📚"; }

    container.innerHTML = `
        <div class="result-card animate-fade text-center">
            <div style="font-size: 4rem; margin-bottom: 1rem;">${emoji}</div>
            <h2>${message}</h2>
            <p style="font-size: 1.5rem; margin: 1rem 0;">คะแนนของคุณ: <strong style="color: var(--primary-color);">${score} / ${currentQuiz.length}</strong></p>
            <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem;">
                <a href="index.html" class="nav-btn">กลับหน้าหลัก</a>
                <button onclick="location.reload()" class="nav-btn active">ทำอีกครั้ง</button>
            </div>
        </div>
    `;
}
