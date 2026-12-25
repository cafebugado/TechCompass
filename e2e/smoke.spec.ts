import { expect, test } from '@playwright/test'

test('a tela inicial abre e permite começar como visitante', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.getByRole('button', { name: 'Começar o teste' }).click()
  await expect(page.getByText('Pergunta 1 de 30')).toBeVisible()
})
