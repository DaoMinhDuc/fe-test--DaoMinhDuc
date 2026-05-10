import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from './tasksSlice'
import authReducer from './authSlice'
import themeReducer from './themeSlice'

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    auth: authReducer,
    theme: themeReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
