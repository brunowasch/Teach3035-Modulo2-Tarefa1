import React, {useState} from 'react';
import './App.css';
import './style.css'

function App() {
  const [count, setCount] = useState<number>(0)

  function incrementNumber() {
    setCount((counting) => counting + 1)
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Contador de cliques!</h1>
        <p>
          O botão foi clicado <b>{count}</b> vezes.
        </p>
        <button onClick={incrementNumber} className='button'>Clicar!</button>
        <p className='author'>Feito por Bruno Waschburger Silva</p>
      </header>
    </div>
  );
}

export default App;
