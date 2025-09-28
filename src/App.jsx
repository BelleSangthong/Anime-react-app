import './css/App.css'
import Favorites from "./pages/Favorites"
import Home from "./pages/Home"
import { Routes, Route } from "react-router-dom"
import NavBar from "./components/Navbar"
import { AnimeProvider } from './contexts/AnimeContext'
import NotFound from './components/NotFound'
import ItemDetail from './components/ItemDetail'

function App() {
  return (
    <AnimeProvider>
      <NavBar />
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/item/:id" element={<ItemDetail />} /> 
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    </AnimeProvider>
  );
}

export default App
