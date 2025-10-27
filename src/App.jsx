import { useState } from 'react'
import { useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const hasLiked = true;

const Card = ({name}) => { 
  const [hasLiked, setHasLiked] = useState(false);
  const [count, setCount] = useState(0)

    useEffect(() => 
    {
      console.log(`CARD RENDERED`);
    },
    []
  );

  useEffect(() => 
    {
      console.log(`${name} has been liked: ${hasLiked}`);
    },
    [name, hasLiked]
  );

  return (
  <div className="card" onClick={() => setCount((prevState) => prevState + 1)}>
    <h2>{name} <br/> {count || null }</h2>
    <button onClick={() => setHasLiked((prevState) => !prevState)}>
      {hasLiked ? '❤️' : '💙'}
    </button>
  </div>
  )
}

const App = () => {

  return (
    <div className="card-container">
      <Card name="Card A" hasLiked={hasLiked}/>
      <Card name="Card B" hasLiked={hasLiked}/>
    </div>
  )
}

export default App
