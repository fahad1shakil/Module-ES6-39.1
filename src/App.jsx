import { useState } from 'react'
import { add, diff, mult, dived as div } from './math/math'


function App() {
  const [count, setCount] = useState(0)

const sum =add(2, 3);
const subs = diff(12, 8)
const guno = mult(2,3)
const dived = 15/2;
const something = div(15/2);

console.log(sum,subs,guno,dived,something);

  return (
    <>

      <h1>React World On the</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
