import { useAtomValue, useSetAtom } from 'jotai'
import { createContext, use } from 'react'
import { dispatchAtom, queueAtom } from './queueAtoms.js'
/**
 * Контексти черги замовлень і хуки, які їх читають.
 *
 * §4.4. Створіть і експортуйте тут два контексти, кожен через
 * createContext(null):
 *   QueueContext          значення — { queue, canUndo, canRedo }: стан
 *                         черги (present з історії) і чи є що скасувати
 *                         й повторити;
 *   QueueDispatchContext  значення — dispatch ред'юсера черги.
 *
 * §4.5. Хуки для компонентів. Кожен читає свій контекст, а якщо компонент
 * рендериться не всередині <QueueProvider>, кидає помилку, у тексті якої
 * названо QueueProvider.
 *
 * Поки що хуки кидають помилку. Вимоги — у тестах
 * tests/queueContext.test.jsx і tests/QueueProvider.test.jsx.
 */

export const QueueStoreContext = createContext(null)

function useQueueStore(hookName) {
  const store = use(QueueStoreContext)
  if (store === null) {
    throw new Error(`${hookName} must be used within a QueueProvider`)
  }
  return store
}

export function useQueue() {
  const store = useQueueStore('useQueue')
  return useAtomValue(queueAtom, { store })
}

export function useQueueDispatch() {
  const store = useQueueStore('useQueueDispatch')
  return useSetAtom(dispatchAtom, { store })
}
