const quizQuestions=[
    { question: "What is the largest desert in the world", answer:"Antartica" },
    { question: "Which river is the longest in the world?", answer: "Nile" },
    { question: "What is the chemical symbol for gold?", answer: "Au" },
    { question: "Which organ in the human body produces insulin?", answer: "Pancreas" },
    { question: "Which country hosted the 2024 Summer Olympics?", answer: "France" },
    { question: "What is the capital city of Japan?", answer: "Tokyo" },
    { question: "Which planet is known as the Red Planet?", answer: "Mars" },
]
const runQuiz=()=>{
    let score =0 ;
    for (let i = 0 ; i < quizQuestions.length; i++ ) {
        const userAnswer =prompt(quizQuestion[i].question);
        if (userAnswer && userAnswer.toLowerCase().trim()== quizQuestions[i].answer.toLowerCase().trim()){
            alert("Correct!");
            score++;
        } else {
            alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
        } 
    }
    alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`)
}

runQuiz();