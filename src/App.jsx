import React from 'react'
import Home from './component/Home'
import Header from './component/Header'

const App = () => {
  return (
    <>
     <Header />
     <div className='mt-25'>
     <Home />
     <hr className='text-gray-400'/>

     </div>
    </>
  )
}

export default App
