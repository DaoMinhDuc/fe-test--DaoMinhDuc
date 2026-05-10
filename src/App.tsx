import { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Provider, useSelector } from 'react-redux'
import { ConfigProvider, App as AntApp, theme } from 'antd'
import viVN from 'antd/locale/vi_VN'
import { store } from './store'
import { antdTheme } from './theme'
import AppRouter from './router/AppRouter'
import { Toaster } from 'react-hot-toast'
import { selectIsDarkMode } from './store/themeSlice'

const AppRoot = () => {
  const isDarkMode = useSelector(selectIsDarkMode)

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  return (
    <ConfigProvider
      theme={{
        ...antdTheme,
        algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
      locale={viVN}
    >
      <AntApp>
        <BrowserRouter>
          <AppRouter />
          <Toaster position="top-right" toastOptions={{ style: { borderRadius: '12px', background: isDarkMode ? '#1f2937' : '#333', color: '#fff' } }} />
        </BrowserRouter>
      </AntApp>
    </ConfigProvider>
  )
}

function App() {
  return (
    <Provider store={store}>
      <AppRoot />
    </Provider>
  )
}
export default App
