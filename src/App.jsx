
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>My First React CI/CD App 🚀</h1>

      <p>Hello bro! I am learning React,js,node.js</p>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}

export default App;
