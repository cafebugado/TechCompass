import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

interface VercelConfig {
  headers: { source: string; headers: { key: string; value: string }[] }[]
}

// O `vite preview` não aplica o vercel.json; o teste aplica a mesma CSP.
const config: VercelConfig = JSON.parse(readFileSync('vercel.json', 'utf8'))
const csp = config.headers
  .flatMap((rule) => rule.headers)
  .find((header) => header.key === 'Content-Security-Policy')?.value

// PNG transparente de 1 x 1, para o avatar sem rede.
const PIXEL = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  'base64',
)

test('a CSP do vercel.json não bloqueia nada no fluxo completo', async ({
  page,
}) => {
  expect(csp).toBeTruthy()
  const violations: string[] = []
  page.on('console', (message) => {
    if (/Content Security Policy/i.test(message.text())) {
      violations.push(message.text())
    }
  })

  await page.route(/\/$/, async (route) => {
    const response = await route.fetch()
    await route.fulfill({
      response,
      headers: { ...response.headers(), 'content-security-policy': csp ?? '' },
    })
  })
  await page.route('https://api.github.com/users/octocat', (route) =>
    route.fulfill({
      json: {
        login: 'octocat',
        name: 'The Octocat',
        avatar_url: 'https://avatars.githubusercontent.com/u/583231',
      },
    }),
  )
  await page.route('https://avatars.githubusercontent.com/**', (route) =>
    route.fulfill({ contentType: 'image/png', body: PIXEL }),
  )
  await page.route('**/api/career-content', (route) =>
    route.fulfill({ json: { markdown: '### Passo 1\n\n- Aprenda SQL' } }),
  )

  await page.goto('/')
  await page.getByRole('textbox').fill('octocat')
  await page.getByRole('button', { name: 'Começar o teste' }).click()
  await expect(page.getByText('The Octocat')).toBeVisible()

  for (let n = 1; n <= 30; n++) {
    await expect(page.getByText(`Pergunta ${n} de 30`)).toBeVisible()
    await page
      .getByRole('group', { name: 'Respostas' })
      .getByRole('button')
      .first()
      .click()
  }

  await page.getByRole('button', { name: /Plano de estudos/ }).click()
  await expect(page.getByRole('heading', { name: 'Passo 1' })).toBeVisible()

  expect(violations).toEqual([])
})
