
import { Suspense } from 'react'
import './App.css'
import Countries from './countries'

const countriespromise = fetch("https://openapi.programming-hero.com/api/all")
.then(res=>res.json())



function App() {
  

  return (
    <>
     
     <Suspense fallback={<p>Waiting for countries</p>}>
      <Countries countriespromise={countriespromise}></Countries>
     </Suspense>

    </>
  )
}

export default App
