import { describe, expect, it } from 'vitest'
import { filterBooks } from './filterBooks'
import type { Book } from './types'

const books: Book[] = [
  {
    id: 'shadows',
    title: 'Тіні забутих предків',
    author: 'Михайло Коцюбинський',
    year: 1911,
    genre: 'novel',
  },
  {
    id: 'hobbit',
    title: 'Гобіт, або Туди і звідти',
    author: 'Дж. Р. Р. Толкін',
    year: 1937,
    genre: 'fantasy',
  },
  {
    id: 'cosmos',
    title: 'Космос',
    author: 'Карл Саган',
    year: 1980,
    genre: 'science',
  },
  {
    id: 'selfish-gene',
    title: 'Егоїстичний ген',
    author: 'Річард Докінз',
    year: 1976,
    genre: 'science',
  },
]

function titles(result: Book[]) {
  return result.map((book) => book.title)
}

describe('filterBooks', () => {
  it('знаходить книжку за частиною назви', () => {
    expect(titles(filterBooks(books, 'забутих', 'all'))).toEqual([
      'Тіні забутих предків',
    ])
  })

  it('знаходить книжку за частиною імені автора', () => {
    expect(titles(filterBooks(books, 'Саган', 'all'))).toEqual(['Космос'])
  })

  it('шукає без урахування регістру', () => {
    expect(titles(filterBooks(books, 'ТОЛКІН', 'all'))).toEqual([
      'Гобіт, або Туди і звідти',
    ])
  })

  it('залишає лише книжки обраного жанру', () => {
    expect(titles(filterBooks(books, '', 'science'))).toEqual([
      'Космос',
      'Егоїстичний ген',
    ])
  })

  it('залишає лише книжки, що відповідають і пошуку, і жанру', () => {
    expect(titles(filterBooks(books, 'ін', 'science'))).toEqual([
      'Егоїстичний ген',
    ])
  })

  it('без пошуку й жанру повертає всі книжки', () => {
    expect(titles(filterBooks(books, '', 'all'))).toEqual(titles(books))
  })
})
