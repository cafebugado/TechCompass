import { useEffect, useRef, type MouseEvent } from 'react'
import type { Question } from '../../domain/types'
import { ProgressBar } from '../../ui/ProgressBar'

interface QuestionScreenProps {
  question: Question
  index: number
  total: number
  selectedAnswer: number | undefined
  onAnswer: (questionIndex: number, answerIndex: number) => void
  onBack: () => void
}

export function QuestionScreen({
  question,
  index,
  total,
  selectedAnswer,
  onAnswer,
  onBack,
}: QuestionScreenProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)

  // Leva o foco para a nova pergunta, para teclado e leitor de tela.
  useEffect(() => {
    titleRef.current?.focus()
  }, [index])

  function handleClick(event: MouseEvent<HTMLButtonElement>, answer: number) {
    // O segundo clique de um clique duplo cai na pergunta seguinte, já na tela.
    if (event.detail > 1) return
    onAnswer(index, answer)
  }

  return (
    <div className="question-screen">
      <div className="question-nav">
        <button type="button" onClick={onBack} className="back-btn">
          Voltar
        </button>
      </div>

      <ProgressBar current={index + 1} total={total} />

      <h2 ref={titleRef} tabIndex={-1} className="question-title">
        {question.text}
      </h2>

      <div className="answers-grid">
        {question.answers.map((answer, i) => (
          <button
            // Chave por pergunta: cada pergunta recebe botões novos.
            key={`${index}-${i}`}
            type="button"
            onClick={(event) => handleClick(event, i)}
            aria-pressed={selectedAnswer === i}
            className={
              selectedAnswer === i
                ? 'answer-btn answer-btn--selected'
                : 'answer-btn'
            }
          >
            {answer.text}
          </button>
        ))}
      </div>
    </div>
  )
}
