import React from 'react'
import NeonInput from './NeonInput'

export default {
  title: 'Components/Input',
  component: NeonInput,
  parameters: {
    layout: 'padded'
  }
}

export const Default = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your email',
    value: '',
    onChange: () => {}
  }
}

export const WithError = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
    value: '',
    error: 'Password must be at least 6 characters',
    onChange: () => {}
  }
}

export const WithVoiceInput = {
  args: {
    label: 'Produce Name',
    type: 'text',
    placeholder: 'Enter produce name or use voice input',
    value: '',
    voiceInput: true,
    onChange: () => {}
  }
}

export const Password = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
    value: 'password123',
    onChange: () => {}
  }
}

export const Required = {
  args: {
    label: 'Required Field',
    type: 'text',
    placeholder: 'This field is required',
    value: '',
    required: true,
    onChange: () => {}
  }
}

export const WithIcon = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your email',
    value: '',
    icon: '📧',
    onChange: () => {}
  }
}

