import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BookCard } from './BookCard'
import type { Book } from '../types'

const book: Book = {
  id: 'shadows',
  title: 'Тіні забутих предків',
  author: 'Михайло Коцюбинський',
  year: 1911,
  genre: 'novel',
}

describe('BookCard', () => {
  it('показує назву книжки як заголовок', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('heading', { name: 'Тіні забутих предків' }),
    ).toBeInTheDocument()
  })

  it('показує автора і рік видання', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(screen.getByText('Михайло Коцюбинський, 1911')).toBeInTheDocument()
  })

  it('кнопка «В обране» натиснута лише тоді, коли книжка в обраному', () => {
    const { rerender } = render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )
    expect(
      screen.getByRole('button', { name: 'В обране', pressed: false }),
    ).toBeInTheDocument()

    rerender(
      <BookCard book={book} isFavorite={true} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('button', { name: 'В обране', pressed: true }),
    ).toBeInTheDocument()
  })

  it('передає в onToggleFavorite id книжки, коли натиснули «В обране»', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()
    render(
      <BookCard
        book={book}
        isFavorite={false}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'В обране' }))

    expect(onToggleFavorite).toHaveBeenCalledTimes(1)
    expect(onToggleFavorite).toHaveBeenCalledWith('shadows')
  })
})
