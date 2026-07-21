import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import App from './App.jsx'
import './index.css'

// MUI theme aligned with the "认识中国" brand color (Chinese red).
const theme = createTheme({
  palette: {
    primary: { main: '#b13a2b' },
    secondary: { main: '#2b6cb0' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: [
      '"Noto Sans SC"',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      '"PingFang SC"',
      '"Hiragino Sans GB"',
      '"Microsoft YaHei"',
      'sans-serif',
    ].join(','),
    h1: { fontFamily: '"Noto Serif SC","Songti SC","SimSun",serif', fontWeight: 700 },
    h2: { fontFamily: '"Noto Serif SC","Songti SC","SimSun",serif', fontWeight: 700 },
    h3: { fontFamily: '"Noto Serif SC","Songti SC","SimSun",serif', fontWeight: 700 },
    h4: { fontFamily: '"Noto Serif SC","Songti SC","SimSun",serif', fontWeight: 700 },
    h5: { fontFamily: '"Noto Serif SC","Songti SC","SimSun",serif', fontWeight: 600 },
    h6: { fontFamily: '"Noto Serif SC","Songti SC","SimSun",serif', fontWeight: 600 },
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HashRouter>
        <App />
      </HashRouter>
    </ThemeProvider>
  </React.StrictMode>,
)
