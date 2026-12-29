import './App.css'
import StateTopic from './topics/01-states-props/Demo/StateTopic'
import Layout from './shared/Layout'
import { Route, Routes } from 'react-router-dom'
import HomePage from './shared/HomePage'

function App() {

  return (
  <>
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path='/state' element={<StateTopic />} />
      </Route>
    </Routes>
  </>

  )
}

export default App
