import type { UnknownAction } from '@reduxjs/toolkit'
import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { resetApp } from './app-actions'
import productsReducer from './slices/products-slice'

const appReducer = combineReducers({
  products: productsReducer,
})

const rootReducer = (state: ReturnType<typeof appReducer> | undefined, action: UnknownAction) => {
  if (resetApp.match(action)) {
    return appReducer(undefined, action)
  }
  return appReducer(state, action)
}
export const store = configureStore({
  reducer: rootReducer,
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
