import { Route, Routes } from 'react-router'
import Landing from './pages/Landing'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Landing/>}/>
      </Routes>
    </>
  )
}

export default App