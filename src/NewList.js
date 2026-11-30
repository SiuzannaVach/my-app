import { memeo, useCallback } from "react";

const NewList = memo(({ addItem }) => {
  console.log("render new list");
  const handleSubmit = (e) => {
    e.preventDefault();

    const addItem = useCallback((value) => {
      setList([...List, value]);
    }, []);

    return (
      <div class Name="App">
        <header className="App-header"></header>
      </div>
    );
  };
});

export default App;
