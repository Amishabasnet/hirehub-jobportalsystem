import { BrowserRouter, Routes } from 'react-router-dom'
import './App.css'
import { Home, Route } from 'lucide-react'
import Jobs from './pages/Jobs/Jobs'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/jobs' element={<Jobs />}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App;
