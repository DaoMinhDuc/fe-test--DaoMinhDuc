import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ConfigProvider, App as AntApp } from 'antd'
import viVN from 'antd/locale/vi_VN'
import { store } from './store'
import { antdTheme } from './theme'
import AppRouter from './router/AppRouter'
import { Toaster } from 'react-hot-toast'
function App() {
  return (
    <Provider store={store}>
      <ConfigProvider theme={antdTheme} locale={viVN}>
        <AntApp>
          <BrowserRouter>
            <AppRouter />
            <Toaster position="top-right" toastOptions={{ style: { borderRadius: '12px', background: '#333', color: '#fff' } }} />
          </BrowserRouter>
        </AntApp>
      </ConfigProvider>
    </Provider>
  )
}
export default App
