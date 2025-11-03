import React from 'react'
import LoadingScreen from './LoadingScreen'

export default {
  title: 'Components/LoadingScreen',
  component: LoadingScreen,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Full-screen loading indicator displayed during app initialization or data fetching.'
      }
    }
  }
}

export const Default = {
  render: () => <LoadingScreen />,
  parameters: {
    docs: {
      description: {
        story: 'Default loading screen with KrishiRaksha branding'
      }
    }
  }
}

