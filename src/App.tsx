import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ConfigProvider, App as AntApp } from 'antd'
import viVN from 'antd/locale/vi_VN'
import { store } from './store'
import { antdTheme } from './theme'
import AppRouter from './router/AppRouter'
function App() {
  return (
    <Provider store={store}>
      <ConfigProvider theme={antdTheme} locale={viVN}>
        <AntApp>
          <BrowserRouter>
            <AppRouter />
          </BrowserRouter>
        </AntApp>
      </ConfigProvider>
    </Provider>
  )
}
export default App
