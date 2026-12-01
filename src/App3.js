//import { useCounter } from "./useCounter";
import ControlledForms from "./ControlledForms/ControlledForms";
import Formik from "./Forms/Formik";
import HookForms from "./Forms/HookForms";
import TodoComponent from "./TodoComponent";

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
      {/*<UncontrolledForm />
      <ControlledForms />
      <Formik />
      <HookForms />*/}
      <TodoComponent />
    </div>
  );
}

export default App;
