import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const answers = (page: Page) =>
  page.getByRole('group', { name: 'Respostas' }).getByRole('button')

async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(
    violations.map(
      (v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`,
    ),
  ).toEqual([])
}

async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
}

async function goThroughScreens(
  page: Page,
  check: (page: Page) => Promise<void>,
) {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await check(page)

  await page.getByRole('button', { name: 'Começar o teste' }).click()
  await expect(page.getByText('Pergunta 1 de 30')).toBeVisible()
  await answers(page).nth(1).click()
  await page.getByRole('button', { name: 'Voltar' }).click()
  // Pergunta com resposta marcada, o estado visual mais carregado.
  await expect(answers(page).nth(1)).toHaveAttribute('aria-pressed', 'true')
  await check(page)

  for (let n = 1; n <= 30; n++) {
    await expect(page.getByText(`Pergunta ${n} de 30`)).toBeVisible()
    await answers(page).first().click()
  }
  await expect(
    page.getByRole('button', { name: 'Refazer o teste' }),
  ).toBeVisible()
  await check(page)
}

test.describe('acessibilidade', () => {
  test.use({ reducedMotion: 'reduce' })

  test('nenhuma violação do axe nas três telas', async ({ page }) => {
    await goThroughScreens(page, expectNoViolations)
  })

  test('sem rolagem horizontal em 320 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await goThroughScreens(page, expectNoHorizontalScroll)
  })

  test('um h1 por tela', async ({ page }) => {
    await goThroughScreens(page, async (p) => {
      await expect(p.getByRole('heading', { level: 1 })).toHaveCount(1)
    })
  })
})
