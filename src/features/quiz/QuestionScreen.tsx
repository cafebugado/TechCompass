import { useEffect, useRef, type MouseEvent } from 'react'
import type { Question } from '../../domain/types'
import { Button } from '../../ui/Button'
import { ProgressBar } from '../../ui/ProgressBar'
import styles from './QuestionScreen.module.css'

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
    <div className={styles.screen}>
      <div className={styles.top}>
        <Button variant="quiet" onClick={onBack}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Voltar
        </Button>
        <ProgressBar current={index + 1} total={total} />
      </div>

      <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
        {question.text}
      </h1>

      <div className={styles.answers} role="group" aria-label="Respostas">
        {question.answers.map((answer, i) => (
          <button
            // Chave por pergunta: cada pergunta recebe botões novos.
            key={`${index}-${i}`}
            type="button"
            onClick={(event) => handleClick(event, i)}
            aria-pressed={selectedAnswer === i}
            className={styles.answer}
          >
            {answer.text}
          </button>
        ))}
      </div>
    </div>
  )
}
