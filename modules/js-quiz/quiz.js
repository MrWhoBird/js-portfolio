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

    const userAnswers = [form.q1.value, form.q2.value, form.q3.value, form.q4.value];

    userAnswers.forEach((answer, indx) => {
        // set the correct answer for this question
        const correctAnswer = correctAnswers[indx];
        // get ALL inputs for this question
        const inputs = form.querySelectorAll(`input[name="q${indx + 1}"]`);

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

        if (answer === correctAnswer) {
            score += 25;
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