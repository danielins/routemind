import { ThemeProvider } from './contexts/theme'
import { ThemeToggle } from './components/ui/buttons/ThemeToggle/ThemeToggle'

function App() {
  return (
    <ThemeProvider>
      <ThemeToggle />
      <h1>RouteMind</h1>
    </ThemeProvider>
  )
}

export default App
