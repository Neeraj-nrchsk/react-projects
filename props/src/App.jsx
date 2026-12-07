import React from 'react'
import Profile from './components/profile'

const App = () => {
  return (
    
    <>
    <div className="props">
      <h1>Props in react!</h1>
    </div>

    <Profile user="Deer" img="https://images.unsplash.com/photo-1719523410616-953bdf214ad7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"  alt="deer"/>
    <Profile user="Stag" img="https://images.unsplash.com/photo-1788888884006-f93f8dfc059d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="stag"/>
    <Profile user="bouquets" img="https://plus.unsplash.com/premium_photo-1789652752048-eda45e883a7c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="bouquets" />
    </>
  )
}

export default App