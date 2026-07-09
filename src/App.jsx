import './App.css';
import Greeting from "./greeting.jsx";
import Message from "./message.jsx";
import Button from "./button.jsx"

function App() {

  function handleClick() {
    console.log('Button has been clicked')
  }

  return (
    <div>
      <Greeting name="John" />
      <Message text="Welcome to this site"/>
      <Button onClick={handleClick}></Button>    
      </div>
  );
}

export default App;
