import { createStore } from 'jotai'
import { useState } from 'react'
import { loadOrders } from '../data/orders.js'
import { historyAtom } from './queueAtoms.js'
import { QueueStoreContext } from './queueContext.js'
import { createInitialState } from './queueReducer.js'
import { createHistory } from './withUndo.js'
/**
 * §4.5. Провайдер черги: компонент, який зберігає стан черги в useReducer
 * з withUndo(queueReducer), як зараз App, і передає його через
 * QueueContext і QueueDispatchContext компонентам, отриманим як children.
 *
 * Поки що кидає помилку. Вимоги — у тестах tests/QueueProvider.test.jsx.
 */

function createQueueStore() {
  const store = createStore()
  store.set(historyAtom, createHistory(createInitialState(loadOrders())))
  return store
}

export default function QueueProvider({ children }) {
  const [store] = useState(createQueueStore)
  return <QueueStoreContext value={store}>{children}</QueueStoreContext>
}
