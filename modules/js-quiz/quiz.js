const correctAnswers = ['b','c','c','a'];
const result = document.querySelector('#result');
const form = document.querySelector('form');
const submitButton = document.querySelector('body > div > div.card.shadow-sm > div > form > div.text-center > button')
const tryAgainButton = document.querySelector('#result > div > div > button')

const generateQuestionButton = document.querySelector('#generator');
const generatedQuestion = document.querySelector('.generatedquestion');

// form.addEventListener('submit', e => {
//     e.preventDefault();

//     let score = 0;
//     const userAnswers = [form.q1.value, form.q2.value, form.q3.value, form.q4.value ];
    
//     userAnswers.forEach((answer, indx) => {
//         if(answer === correctAnswers[indx]){
//             score += 25;
//         }else{

//         }
//     })

//     result.querySelector(".display-6").textContent = `${score}%`;
//     result.classList.remove('d-none');
// });
// form.addEventListener('submit', e => {
//     e.preventDefault();

//     let score = 0;
//     const userAnswers = [form.q1.value, form.q2.value, form.q3.value, form.q4.value];

//     userAnswers.forEach((answer, indx) => {
//         const correct = correctAnswers[indx];
//         const question = form[`q${indx + 1}`];
//         console.log(question)

//         // get all options for this question
//         const options = question.closest('div').parentElement.querySelectorAll('.form-check');
        
//         options.forEach(option => {
//             const input = option.querySelector('input');

//             // highlight correct answer
//             if (input.value === correct) {
//                 option.classList.add('text-success');
//             }

//             // highlight wrong selected answer
//             if (input.checked && input.value !== correct) {
//                 option.classList.add('text-danger');
//             }
//         });

//         // score
//         if (answer === correct) {
//             score += 25;
//         }
//     });

//     result.querySelector(".display-6").textContent = `${score}%`;
//     result.classList.remove('d-none');
// });

form.addEventListener('submit', e => {
    e.preventDefault();

    let score = 0;
    const userAnswers = [form.q1.value, form.q2.value, form.q3.value, form.q4.value];

    userAnswers.forEach((answer, indx) => {
        const correct = correctAnswers[indx];

        // get ALL inputs for this question
        const inputs = form.querySelectorAll(`input[name="q${indx + 1}"]`);

        inputs.forEach(input => {
            const option = input.closest('.form-check');

            // correct answer → green
            if (input.checked && input.value === correct) {
                option.classList.add('text-success');
            }

            // wrong selected → red
            if (input.checked && input.value !== correct) {
                option.classList.add('text-danger');
            }
        });

        if (answer === correct) {
            score += 25;
        }
    });

    result.querySelector(".display-6").textContent = `${score}%`;
    result.classList.remove('d-none');
    submitButton.classList.add('disabled');
});

tryAgainButton.addEventListener('click', () => {
    //scrollTo({ top: 0, behavior: 'smooth' });
    history.scrollRestoration = "manual";
    location.reload();
});

generator.addEventListener('click', () => {
    console.log("generated");
    
    generatedQuestion.textContent = 'generated';
});