import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentLanguage: 'en',
  availableLanguages: ['en', 'hi', 'ta', 'te', 'kn', 'mr', 'gu', 'pa', 'bn', 'or', 'as', 'ml', 'ur'],
  voiceInputEnabled: false
}

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action) => {
      state.currentLanguage = action.payload
    },
    toggleVoiceInput: (state) => {
      state.voiceInputEnabled = !state.voiceInputEnabled
    },
    setVoiceInput: (state, action) => {
      state.voiceInputEnabled = action.payload
    }
  }
})

export const { setLanguage, toggleVoiceInput, setVoiceInput } = languageSlice.actions
export default languageSlice.reducer

