//buttons
const submitButton = document.querySelector('#submitButton');
const generateQuestionButton = document.querySelector('#generateQuestionButton');
const tryAgainButton = document.querySelector('#tryAgainButton');
const radioButtons = document.querySelectorAll('input[type="radio"]');

const correctAnswers = ['b', 'c', 'c', 'a'];
const userScoreField = document.querySelector('#userScore');
const form = document.querySelector('form');
const generatedQuestion = document.querySelector('#generatedQuestions');



function calculateScore(userAnswers) {
    let score = 0;
    const pointsPerQuestion = 100 / correctAnswers.length;

    userAnswers.forEach((userAnswer, i) => {
        if (userAnswer === correctAnswers[i]) {
            score += pointsPerQuestion;
        }
    });
    console.log(score)
    return score;
}

function highlightAnswers() {
    correctAnswers.forEach((correct, i) => {
        const inputs = form.querySelectorAll(`input[name="q${i + 1}"]`);

        inputs.forEach(input => {
            const option = input.closest('.form-check');

            if (input.value === correct) {
                option.classList.add('text-success');
            }

            if (input.checked && input.value !== correct) {
                option.classList.add('text-danger');
            }
        });
    });
}

function getUserAnswers() {
    const userAnswers = [];

    correctAnswers.forEach((_, i) => {
        const checked = form.querySelector(`input[name="q${i + 1}"]:checked`);
        userAnswers.push(checked ? checked.value : null);
    });

    return userAnswers;
}

function showResults(userScore) {
    userScoreField.querySelector(".display-6").textContent = `${userScore}%`;
    userScoreField.classList.remove('d-none');
    submitButton.classList.add('disabled');
}

function lockForm() {
    radioButtons.forEach(radioButton => {
        radioButton.disabled = true;
    });
    window.scrollTo(0, 0);
}

form.addEventListener('submit', e => {
    e.preventDefault();

    const userAnswers = getUserAnswers();
    const userScore = calculateScore(userAnswers);
    highlightAnswers();

    showResults(userScore);
    // userScoreField.querySelector(".display-6").textContent = `${userScore}%`;
    // userScoreField.classList.remove('d-none');
    // submitButton.classList.add('disabled');
    lockForm();
    // radioButtons.forEach(radioButton => {
    //     radioButton.disabled = true;
    // });
    // window.scrollTo(0, 0);

});

tryAgainButton.addEventListener('click', () => {
    location.reload();
});


generateQuestionButton.addEventListener('click', () => {
    console.log("generated");
    generatedQuestion.textContent = 'generated';
});