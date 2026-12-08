import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoAxeViolations } from '../../tests/axe'
import { SuggestionForm } from './SuggestionForm'

describe('SuggestionForm', () => {
  it('після надсилання порожньої форми позначає кожне поле невалідним і описує помилку', async () => {
    const user = userEvent.setup()
    render(<SuggestionForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    const title = screen.getByLabelText('Назва')
    const author = screen.getByLabelText('Автор')
    const email = screen.getByLabelText('Ваш email')
    expect(title).toBeInvalid()
    expect(title).toHaveAccessibleDescription('Вкажіть назву книжки')
    expect(author).toBeInvalid()
    expect(author).toHaveAccessibleDescription('Вкажіть автора')
    expect(email).toBeInvalid()
    expect(email).toHaveAccessibleDescription('Вкажіть email')
  })

  it('не надсилає форму без автора', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Назва'), 'Тіні забутих предків')
    await user.type(screen.getByLabelText('Ваш email'), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('надсилає значення трьох полів і показує подяку', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Назва'), 'Тіні забутих предків')
    await user.type(screen.getByLabelText('Автор'), 'Михайло Коцюбинський')
    await user.type(screen.getByLabelText('Ваш email'), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Тіні забутих предків',
      author: 'Михайло Коцюбинський',
      email: 'reader@example.com',
    })
    expect(
      await screen.findByText('Дякуємо! Ми розглянемо вашу пропозицію.'),
    ).toBeInTheDocument()
  })

  it('не має порушень доступності, коли показано помилки', async () => {
    const user = userEvent.setup()
    const { container } = render(<SuggestionForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    await expectNoAxeViolations(container)
  })
})
