import React from 'react'
import AppRoutes from './routes/route'
import Navbar from './components/Navbar';

const App = () => {
  return (
    <div className='max-w-7xl'>
      <Navbar />
      <AppRoutes />
    </div>
  )
}


export default App;