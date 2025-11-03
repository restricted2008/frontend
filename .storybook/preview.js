import '../src/index.css'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { I18nextProvider } from 'react-i18next'
import { store } from '../src/store/store'
import i18n from '../src/config/i18n'

export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/i
    }
  },
  layout: 'fullscreen',
  backgrounds: {
    default: 'cream',
    values: [
      {
        name: 'cream',
        value: '#FFF9E5'
      },
      {
        name: 'white',
        value: '#ffffff'
      }
    ]
  }
}

export const decorators = [
  (Story) => (
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <BrowserRouter>
          <div className="min-h-screen bg-cream text-green-primary">
            <Story />
          </div>
        </BrowserRouter>
      </I18nextProvider>
    </Provider>
  )
]

