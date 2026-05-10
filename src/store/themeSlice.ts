import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './index'

interface ThemeState {
  isDarkMode: boolean
}

const getInitialTheme = (): boolean => {
  const saved = localStorage.getItem('taskboard_theme')
  if (saved !== null) {
    return saved === 'dark'
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
}

const initialState: ThemeState = {
  isDarkMode: getInitialTheme(),
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode
      localStorage.setItem('taskboard_theme', state.isDarkMode ? 'dark' : 'light')
    },
    setTheme: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload
      localStorage.setItem('taskboard_theme', action.payload ? 'dark' : 'light')
    },
  },
})

export const { toggleTheme, setTheme } = themeSlice.actions
export const selectIsDarkMode = (state: RootState) => state.theme.isDarkMode

export default themeSlice.reducer
