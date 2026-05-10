import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './index'
export interface AuthUser {
  id: string
  name: string
  email: string
  role: 'admin' | 'member'
  avatar?: string
}
interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
}
export const MOCK_USERS: Array<AuthUser & { password: string }> = [
  {
    id: 'user-001',
    name: 'Admin Nguyễn',
    email: 'admin@taskboard.vn',
    password: 'admin123',
    role: 'admin',
  },
  {
    id: 'user-002',
    name: 'Trần Thị Bình',
    email: 'binh@taskboard.vn',
    password: '123456',
    role: 'member',
  },
]
const savedUser = localStorage.getItem('tb_user')
const initialState: AuthState = {
  user: savedUser ? (JSON.parse(savedUser) as AuthUser) : null,
  isAuthenticated: !!savedUser,
  isLoading: false,
}
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload
      state.isAuthenticated = true
      state.isLoading = false
      localStorage.setItem('tb_user', JSON.stringify(action.payload))
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      localStorage.removeItem('tb_user')
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    registerSuccess: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload
      state.isAuthenticated = true
      state.isLoading = false
      localStorage.setItem('tb_user', JSON.stringify(action.payload))
    },
  },
})
export const { loginSuccess, logout, setLoading, registerSuccess } = authSlice.actions
export const selectCurrentUser = (state: RootState) => state.auth.user
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated
export const selectAuthLoading = (state: RootState) => state.auth.isLoading
export default authSlice.reducer
