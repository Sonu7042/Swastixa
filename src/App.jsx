import React from 'react'
import Home from './component/Home'
import Header from './component/Header'
import Services from './component/Service'
import ResultsSection from './component/Result'
import DemandGen from './component/DemandGen'

const App = () => {
  return (
    <>
     <Header />
     <div className='mt-25'>
     <Home />
     <ResultsSection/>
     <Services/>
     <DemandGen/>
     </div>
    </>
  )
}

export default App
