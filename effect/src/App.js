
import './App.css';
import { useState } from 'react';
import News from './components/News';

function App() {
  const [category,setCategory] = useState("general");

  return (
    <div className="App">
      <h1>News Application</h1>
      <button onClick={() => setCategory("general")}>General</button>
       <button onClick={() => setCategory("technology")}>Technology</button>
        <button onClick={() => setCategory("sports")}>Sports</button>
        <News category={category}></News>
      
    </div>
  );
}

export default App;
