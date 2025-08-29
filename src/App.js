import './App.css';
import {Hello, Welcome, ChangingColor, Counter, MyCar} from './hello';

function App() {
  return (
    <div>
      <Hello/>
      <Welcome name= "Lakhvinder"/>
      <Welcome name= "Chotu"/>
      <ChangingColor/> 
      <Counter/>
      <MyCar/>
    </div>
  );
}

export default App;
