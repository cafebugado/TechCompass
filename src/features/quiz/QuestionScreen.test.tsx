import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { QUESTIONS } from '../../domain/questions'
import type { Question } from '../../domain/types'
import { QuestionScreen } from './QuestionScreen'

function firstQuestion(): Question {
  const first = QUESTIONS[0]
  if (!first) throw new Error('Sem perguntas')
  return first
}
const question = firstQuestion()

const answerButton = (i: number) =>
  screen.getByRole('button', { name: question.answers[i]?.text })

function renderQuestion(selectedAnswer?: number) {
  const onAnswer = vi.fn()
  render(
    <QuestionScreen
      question={question}
      index={0}
      total={QUESTIONS.length}
      selectedAnswer={selectedAnswer}
      onAnswer={onAnswer}
      onBack={vi.fn()}
    />,
  )
  return { onAnswer }
}

describe('QuestionScreen', () => {
  it('responde com o índice da pergunta e da resposta', () => {
    const { onAnswer } = renderQuestion()
    fireEvent.click(answerButton(1), { detail: 1 })
    expect(onAnswer).toHaveBeenCalledWith(0, 1)
  })

  it('ignora o segundo clique de um clique duplo', () => {
    const { onAnswer } = renderQuestion()
    fireEvent.click(answerButton(0), { detail: 2 })
    expect(onAnswer).not.toHaveBeenCalled()
  })

  it('aceita ativação pelo teclado', () => {
    const { onAnswer } = renderQuestion()
    fireEvent.click(answerButton(2), { detail: 0 })
    expect(onAnswer).toHaveBeenCalledWith(0, 2)
  })

  it('marca a resposta já escolhida e põe o foco no título', () => {
    renderQuestion(3)
    expect(screen.getByRole('button', { pressed: true })).toHaveTextContent(
      question.answers[3]?.text ?? '',
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '1',
    )
  })
})
