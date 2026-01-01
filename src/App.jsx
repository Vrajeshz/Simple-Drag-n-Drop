import { useState } from "react";
import { closestCorners, DndContext } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import "./App.css";
import "./component/Task/Task.css";
import { Colum } from "./component/Colum/Colum";

function App() {
  const [task, setTask] = useState([
    { id: 1, content: "Task abc" },
    { id: 2, content: "Task xyz" },
    { id: 3, content: "Task bcd" },
    { id: 4, content: "Task def" },
  ]);

  const [input, setInput] = useState("");
  const addTask = () => {
    if (!input.trim()) return;
    setTask([...task, { id: Date.now(), content: input }]);
    setInput("");
  };

  const handlerDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      setTask((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <>
      <div className="App">
        <h1>My task ✅</h1>
        <div className="input-group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a task..."
            className="task-input"
          />
          <button onClick={addTask} className="add-button">
            Add Task
          </button>
        </div>
        <DndContext
          collisionDetection={closestCorners}
          onDragEnd={handlerDragEnd}
        >
          <Colum tasks={task} />
        </DndContext>
      </div>
    </>
  );
}

export default App;
