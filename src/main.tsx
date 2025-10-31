import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ConfigProvider, theme as antdTheme } from 'antd'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider
    theme={{
          algorithm: antdTheme.defaultAlgorithm,
          token: {
            colorPrimary: "#ff7a00", // Bright orange
            colorBgBase: "#fdfdfdff",  // Black background
            colorTextBase: "#000000ff", // White text
            borderRadius: 6,
            // colorBorder: "#ff7a00",
            colorLink: "#ff7a00",
            colorLinkHover: "#ffa64d",
          },
        }}>
    <App />
    </ConfigProvider>
  </StrictMode>,
)
