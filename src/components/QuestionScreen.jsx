const QuestionScreen = ({ currentQuestionIndex, questions, onSelectAnswer }) => {
  const question = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  return (
    <div className="question-screen">
      <div className="progress-container">
        <p className="progress-text">
          Pergunta {currentQuestionIndex + 1} de {questions.length}
        </p>
        <div className="progress-track">
          <div 
            className="progress-bar" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <h2 className="question-title">{question.text}</h2>

      <div className="answers-grid">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => onSelectAnswer(answer.points)}
            className="answer-btn"
          >
            {answer.text}
          </button>
        ))}
      </div>
    </div>
  )
}

export default QuestionScreen