import "./App.css";
import { useCallback, useEffect, useMemo, useState } from "react";

function Hook() {
  const [list, setList] = useState([1, 2, 3, 4, 5]);

  const handlerUseCallbackExample = useCallback(() => {
    setList([...list, 6]);
  }, [list]);

  useEffect(() => {
    handlerUseCallbackExample();
    console.log("render");
  }, [handlerUseCallbackExample]);

  const handleClick = () => setList([]);

  const memoizedList = useMemo(() => {
    return list;
  }, [list]);

  const handleListChange = () => {
    setList([...list, 6]);
  };

  console.log("render");
  return (
    <div className="App">
      <header className="App-header">
        {memoizedList.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
        <button onClick={handleListChange}>Click me</button>
      </header>
    </div>
  );
}
export default Hook;
