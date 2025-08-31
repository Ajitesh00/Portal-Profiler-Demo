import React, { useState, Profiler } from "react";
import Modal from "./Modal";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const onRenderCallback = (
    id, // "Modal"
    phase, // "mount" or "update"
    actualDuration
  ) => {
    console.log(`Profiler [${id}] ${phase}, took: ${actualDuration}ms`);
  };

  return (
    <div className="app">
      <h1>React Portals + Profilers Demo</h1>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      {isOpen && (
        <Profiler id="Modal" onRender={onRenderCallback}>
          <Modal onClose={() => setIsOpen(false)}>
            <h2>Hello from Portal!</h2>
            <p>This modal is rendered outside #root but still works.</p>
          </Modal>
        </Profiler>
      )}
    </div>
  );
}

export default App;
