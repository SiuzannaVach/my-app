//import { useCounter } from "./useCounter";
import ControletForms from "./ControlledForms/ControletForms";
//import UncontrolledForm from "./UncontrolledForms/UncontrolledForm";
/*function App() {
  const { value, increment, decrement } = useCounter();
  return (
    <div classNmae="App">
      <header className="App-header"></header>
      <p>{value}</p>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
    </div>
  );
}*/
function App() {
  return (
    <div className="App">
      {/*<UncontrolledForm />*/}
      <ControletForms />
    </div>
  );
}

export default App;
