import { GENRE_LABELS } from '../genres'
import { GenreSchema } from '../api/books'
import type { GenreFilter } from '../types'

type BookFiltersProps = {
  query: string
  genre: GenreFilter
  onQueryChange: (query: string) => void
  onGenreChange: (genre: GenreFilter) => void
}

function toGenreFilter(value: string): GenreFilter {
  if (value === 'all') {
    return 'all'
  }
  const result = GenreSchema.safeParse(value)
  return result.success ? result.data : 'all'
}

// Пошук за назвою або автором і вибір жанру. Значення зберігає App.
export function BookFilters({
  query,
  genre,
  onQueryChange,
  onGenreChange,
}: BookFiltersProps) {
  return (
    <div className="filters">
      <label>
        Пошук за назвою або автором
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>
      <label>
        Жанр
        <select
          value={genre}
          onChange={(event) => onGenreChange(toGenreFilter(event.target.value))}
        >
          <option value="all">Усі жанри</option>
          {Object.entries(GENRE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
