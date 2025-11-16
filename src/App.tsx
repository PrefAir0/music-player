import { useState } from 'react'
import './App.css'
import Player from './components/player/player'
import Track_list from './components/track-list/track_list'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="">
      <div className="content">
        <Player/>
        <Track_list/>     
      </div>
    </div>
  )
}

export default App
