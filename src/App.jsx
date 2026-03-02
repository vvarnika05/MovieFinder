import './css/App.css'
import Favorites from './pages/Favorites'
import HomePage from './pages/HomePage'
import { Routes, Route } from "react-router-dom"
import { MovieProvider } from './contexts/MovieContext'
import Navbar from './components/NavBar'

function App() {
  return (
    <MovieProvider>
      <Navbar />
      <main className='main-content'>
        <Routes>
          <Route path="/HomePage" element={<HomePage />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </MovieProvider>
  )
}

export default App
