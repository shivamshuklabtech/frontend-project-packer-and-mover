import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import theme from './theme'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Services from './components/Services'
import Queries from './components/Queries'
import ServiceDetails from './components/ServiceDetails'

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="app-bg">
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/services' element={<Services />} />
          <Route path='/services/:id' element={<ServiceDetails />} />
          <Route path='/queries' element={<Queries />} />
        </Routes>
      </div>
    </ThemeProvider>
  )
}
