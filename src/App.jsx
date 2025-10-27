
import Header from './components/Header'
import About from './features/home/components/About'
import Carousel from './features/home/components/Carousel'
import Input from './features/home/components/Input'
import Phone from './features/home/components/Phone'
import Special from './features/home/components/Special'
import WeCare from './features/home/components/WeCare'
import WhatOur from './features/home/components/WhatOur'

function App() {
 

  return (
    <>
     <Header/>
     <Carousel/>
     <About/>
     <WeCare/>
     <Special/>
     <WhatOur/>
     <Phone/>
     <Input/>
    </>
  )
}

export default App
