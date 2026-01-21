import React from 'react';
import './App.css';
const App=()=>{
  const name='Jhon Doe';
  const age=30;
  const hobbies=['reading','gaming','cooking'];

  return (
    <div className="app-container">
      <div className="content">
        <h1>Hello, {name}</h1>
        <p>You are {age} years old.</p>
        <p>Your hobbies: </p>
        <ul>
          {hobbies.map((hobby,index)=>(
            <li key={index}>{hobby}</li>

          ))}
        </ul>
      </div>
    </div>
  );
};
export default App;



