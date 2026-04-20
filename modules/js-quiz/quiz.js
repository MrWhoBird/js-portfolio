//buttons
const submitButton = document.querySelector('#submitButton');
const generateQuestionButton = document.querySelector('#generateQuestionButton');
const tryAgainButton = document.querySelector('#tryAgainButton');
const radioButtons = document.querySelectorAll('input[type="radio"]');

const correctAnswers = ['b', 'c', 'c', 'a'];
const userScoreField = document.querySelector('#userScore');
const form = document.querySelector('form');
const generatedQuestion = document.querySelector('#generatedQuestions');


form.addEventListener('submit', e => {
    e.preventDefault();

    let score = 0;

    const userAnswers = [];

    correctAnswers.forEach((_, i) => {
        const checked = form.querySelector(`input[name="q${i + 1}"]:checked`);
        userAnswers.push(checked ? checked.value : null);
    });

    userAnswers.forEach((userAnswer, indx) => {
        // set the correct answer for this question
        const correctAnswer = correctAnswers[indx];
        // get ALL inputs for this question
        const inputs = form.querySelectorAll(`input[name="q${indx + 1}"]`);
        // ✅ Better
        // Pre - group once:
        // const questions = form.querySelectorAll('.mb-4'); // or a dedicated class
        // Then operate on each question container.

            inputs.forEach(input => {
                const option = input.closest('.form-check');

                // correct answer → green
                if (input.value === correctAnswer) {
                    option.classList.add('text-success');
                }

                // wrong selected → red
                if (input.checked && input.value !== correctAnswer) {
                    option.classList.add('text-danger');
                }
            });

        const pointsPerQuestion = 100 / correctAnswers.length;
        if (userAnswer === correctAnswer) {
            score += pointsPerQuestion;
        }
    });
    
    userScoreField.querySelector(".display-6").textContent = `${score}%`;
    userScoreField.classList.remove('d-none');
    submitButton.classList.add('disabled');
    radioButtons.forEach(radioButton => {
        radioButton.disabled = true;
    });
    window.scrollTo(0, 0);

});

tryAgainButton.addEventListener('click', () => {
    location.reload();
});


generateQuestionButton.addEventListener('click', () => {
    console.log("generated");
    generatedQuestion.textContent = 'generated';
});