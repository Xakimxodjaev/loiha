import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Contacus from './components/Contacus'
import Input from './components/Input'



const App = () => {
  return (
    <div>
      <Header />
      <main>
        <Contacus/>
        <Input/>
      </main>
      <Footer/>
    </div>
  )
}

export default App