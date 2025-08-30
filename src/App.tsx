import React from 'react';
import './App.css';
import {BrowserRouter,Routes} from 'react-router-dom'
import { Menu } from './component/Menu';
import { MyRouters } from './router/MyRouter';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Menu/>
    
        <MyRouters/>

      </BrowserRouter>
    </div>
  );
}

export default App;
