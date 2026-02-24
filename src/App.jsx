import {useState, useEffect} from 'react'
import Header from './header'

function App() {

  const [count, setCount] = useState(0)

  const [name, setName] = useState()

  const updateCounter = () => {
    setCount(count + 1)
  }

  const updateNameParent = (params) => {
    setName(params)
  }

  useEffect(() => {
    console.log("UseEffect Parent Loading")
  },[count])

  return (
      <>
        <Header passValue={count} updateName={updateNameParent} />

        <p style={{color:"red", fontSize:"20px"}}>{name} - {name}</p>

        <h5>React UseState</h5>
        <p>Counter - {count}</p>

        <button onClick={updateCounter}>
          Update Counter
        </button>
    </>
  )
}

export default App
