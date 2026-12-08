import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../tests/axe'
import { server } from '../tests/server'
import { App } from './App'

describe('App', () => {
  it('показує «Завантажуємо книжки…», а після завантаження — дванадцять книжок', async () => {
    render(<App />)

    expect(screen.getByText('Завантажуємо книжки…')).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(12)
    expect(screen.queryByText('Завантажуємо книжки…')).not.toBeInTheDocument()
  })

  it('пошук залишає лише книжки, що йому відповідають', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    await user.type(screen.getByRole('searchbox'), 'сапковський')

    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(1)
    expect(cards[0]).toHaveAccessibleName('Останнє бажання')
  })

  it('обраний жанр залишає лише книжки цього жанру', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    await user.selectOptions(screen.getByLabelText('Жанр'), 'Наука')

    const names = screen
      .getAllByRole('article')
      .map((card) => within(card).getByRole('heading').textContent)
    expect(names).toEqual(['Коротка історія часу', 'Егоїстичний ген', 'Космос'])
  })

  it('«В обране» змінює кількість обраних книжок у шапці', async () => {
    const user = userEvent.setup()
    render(<App />)
    const card = await screen.findByRole('article', { name: 'Космос' })
    expect(screen.getByText('Обране: 0')).toBeInTheDocument()

    await user.click(within(card).getByRole('button', { name: 'В обране' }))
    expect(screen.getByText('Обране: 1')).toBeInTheDocument()

    await user.click(within(card).getByRole('button', { name: 'В обране' }))
    expect(screen.getByText('Обране: 0')).toBeInTheDocument()
  })

  it('показує помилку сервера, а «Спробувати ще» завантажує книжки знову', async () => {
    const user = userEvent.setup()
    server.use(
      http.get('/api/books', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    render(<App />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Не вдалося завантажити книжки')

    await user.click(
      within(alert).getByRole('button', { name: 'Спробувати ще' }),
    )

    expect(await screen.findAllByRole('article')).toHaveLength(12)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('не має порушень доступності після завантаження книжок', async () => {
    const { container } = render(<App />)
    await screen.findAllByRole('article')

    await expectNoAxeViolations(container)
  })
})
