import { expect, test, type Page } from '@playwright/test'
import { CAREER_INFO } from '../src/domain/careers'
import { QUESTIONS } from '../src/domain/questions'

const TOTAL = QUESTIONS.length
const escape = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\/]/g, (char) => `\\${char}`)
const CAREER_TITLE = new RegExp(
  `^(${Object.values(CAREER_INFO)
    .map((info) => escape(info.title))
    .join('|')})$`,
)

const progress = (page: Page, n: number) =>
  page.getByText(`Pergunta ${n} de ${TOTAL}`)

const answers = (page: Page) =>
  page.getByRole('group', { name: 'Respostas' }).getByRole('button')

async function startAsVisitor(page: Page) {
  await page.goto('/')
  await page.getByRole('button', { name: 'Começar o teste' }).click()
  await expect(progress(page, 1)).toBeVisible()
}

async function answerFirst(page: Page, count: number, from = 1) {
  for (let n = from; n < from + count; n++) {
    await expect(progress(page, n)).toBeVisible()
    await answers(page).first().click()
  }
}

test('clique duplo responde só uma pergunta (A2)', async ({ page }) => {
  await startAsVisitor(page)
  await answers(page).first().dblclick()
  await expect(progress(page, 2)).toBeVisible()
  await expect(progress(page, 3)).toHaveCount(0)
})

test('voltar mostra a resposta escolhida e permite trocar (A3)', async ({
  page,
}) => {
  await startAsVisitor(page)
  await answerFirst(page, 1)
  await answers(page).nth(2).click()
  await expect(progress(page, 3)).toBeVisible()

  await page.getByRole('button', { name: 'Voltar' }).click()
  await expect(progress(page, 2)).toBeVisible()
  await expect(answers(page).nth(2)).toHaveAttribute('aria-pressed', 'true')

  await answers(page).nth(1).click()
  await expect(progress(page, 3)).toBeVisible()
})

test('recarregar no meio do teste retoma a mesma pergunta', async ({
  page,
}) => {
  await startAsVisitor(page)
  await answerFirst(page, 5)
  await expect(progress(page, 6)).toBeVisible()
  await page.reload()
  await expect(progress(page, 6)).toBeVisible()
})

test('recarregar no resultado mostra o resultado (C4)', async ({ page }) => {
  await startAsVisitor(page)
  await answerFirst(page, TOTAL)
  // Recarrega antes do fim do antigo atraso artificial de 2 s.
  await page.waitForTimeout(300)
  await page.reload()
  await expect(page.getByRole('heading', { name: CAREER_TITLE })).toBeVisible({
    timeout: 5_000,
  })
  await expect(
    page.getByRole('button', { name: 'Refazer o teste' }),
  ).toBeVisible()
})

test('o teste inteiro pode ser feito só com teclado', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Começar o teste' }).focus()
  await page.keyboard.press('Enter')

  for (let n = 1; n <= TOTAL; n++) {
    await expect(progress(page, n)).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
  }

  await expect(page.getByRole('heading', { name: CAREER_TITLE })).toBeVisible()
})

test('sem rede ao baixar as perguntas, mostra erro e tenta de novo', async ({
  page,
}) => {
  const chunk = /\/questions(-[\w-]+)?\.(js|ts)(\?.*)?$/
  await page.route(chunk, (route) => route.abort('internetdisconnected'))
  await page.goto('/')
  await page.getByRole('button', { name: 'Começar o teste' }).click()

  const alert = page.getByRole('alert')
  await expect(alert).toContainText('Não foi possível carregar as perguntas')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)

  await page.unroute(chunk)
  await alert.getByRole('button', { name: 'Tentar de novo' }).click()
  await expect(progress(page, 1)).toBeVisible()
})
