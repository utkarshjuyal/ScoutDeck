import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Leagues from './pages/Leagues'
import Players from './pages/Players'
import PlayerProfile from './pages/PlayerProfile'
import Compare from './pages/Compare'
import Scout from './pages/Scout'

function App() 
{
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/leagues" element={<Leagues />} />
        <Route path="/players" element={<Players />} />
        <Route path="/players/:id" element={<PlayerProfile />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/scout" element={<Scout />} />
      </Route>
    </Routes>
  )
}


export default App