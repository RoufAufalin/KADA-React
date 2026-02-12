import logo from './logo.svg';
import './App.css';
import MyComponent from './components/MyComponent';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';


import {Routes, Route} from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path='/' element={<HomePage/>}></Route>
      <Route path='/about' element={<AboutPage/>}></Route>
      <Route path='/fitur' element={<MyComponent name ="Fitur Keren"></MyComponent>}></Route>
    </Routes>
  );
}

export default App;
