import React from 'react';
import './App.css';
import Hola from './components/Hola';
import Welcome from './components/Welcome';

function App() {
  return (
    <div className="App">
      <Hola name="Bob" aka="Batman" />
      <Welcome />
    </div>
  );
}

export default App;