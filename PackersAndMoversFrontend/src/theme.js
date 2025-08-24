import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: { main: '#6C5CE7' },
    secondary: { main: '#00B894' },
    background: { default: '#ffffff' },
  },
  typography: {
    fontFamily: 'Inter, Roboto, Arial'
  },
  shape: { borderRadius: 12 }
})

export default theme
