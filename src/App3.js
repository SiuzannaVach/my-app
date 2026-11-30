import { useCounter } from "./useCounter";

function App() {
  const { value, increment, decrement } = useCounter();
  return (
    <div classNmae="App">
      <header className="App-header"></header>
      <p>{value}</p>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
    </div>
  );
}
export default App;
