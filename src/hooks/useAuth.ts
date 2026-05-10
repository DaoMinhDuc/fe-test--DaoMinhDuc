import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from './useAppStore'
import {
  loginSuccess,
  logout,
  registerSuccess,
  setLoading,
  selectCurrentUser,
  selectIsAuthenticated,
  selectAuthLoading,
  MOCK_USERS,
  type AuthUser,
} from '../store/authSlice'
import { generateId } from '../utils/taskUtils'

export function useAuth() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectCurrentUser)
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const isLoading = useAppSelector(selectAuthLoading)

  const login = useCallback(
    async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
      dispatch(setLoading(true))
      await new Promise((r) => setTimeout(r, 800))

      const found = MOCK_USERS.find(
        (u) => u.email === email && u.password === password
      )

      if (found) {
        const { password: _pw, ...authUser } = found
        void _pw
        dispatch(loginSuccess(authUser as AuthUser))
        return { success: true }
      }

      dispatch(setLoading(false))
      return { success: false, error: 'Email hoặc mật khẩu không đúng' }
    },
    [dispatch]
  )

  const register = useCallback(
    async (
      name: string,
      email: string,
      _password: string
    ): Promise<{ success: boolean; error?: string }> => {
      dispatch(setLoading(true))
      await new Promise((r) => setTimeout(r, 800))

      const exists = MOCK_USERS.find((u) => u.email === email)
      if (exists) {
        dispatch(setLoading(false))
        return { success: false, error: 'Email đã được đăng ký' }
      }

      const newUser: AuthUser = {
        id: generateId(),
        name,
        email,
        role: 'member',
      }
      dispatch(registerSuccess(newUser))
      return { success: true }
    },
    [dispatch]
  )

  const logoutUser = useCallback(() => {
    dispatch(logout())
  }, [dispatch])

  return { user, isAuthenticated, isLoading, login, register, logout: logoutUser }
}
