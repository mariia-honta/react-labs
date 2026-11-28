import { atom } from 'jotai'
import { queueReducer } from './queueReducer.js'
import { withUndo } from './withUndo.js'

const undoableQueue = withUndo(queueReducer)

export const historyAtom = atom(null)

export const queueAtom = atom((get) => {
  const history = get(historyAtom)
  return {
    queue: history.present,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  }
})

export const dispatchAtom = atom(null, (get, set, action) => {
  set(historyAtom, undoableQueue(get(historyAtom), action))
})
