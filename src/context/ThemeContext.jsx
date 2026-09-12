import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'namastedev'
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'namastedev') {
      root.classList.add('theme-namastedev')
      document.body.classList.add('theme-namastedev')
    } else {
      root.classList.remove('theme-namastedev')
      document.body.classList.remove('theme-namastedev')
    }
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'namastedev' : 'light'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isNamasteDev: theme === 'namastedev' }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
