import HomePage from './pages/HomePage.jsx'
import WelcomePage from './pages/WelcomePage.jsx'

function App() {
  if (window.location.pathname === '/welcome') {
    return <WelcomePage />
  }

  return <HomePage />
}

export default App
