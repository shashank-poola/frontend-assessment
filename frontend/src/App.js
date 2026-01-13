import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { RunButton } from "./submit";

function App() {
  return (
    <div style={{ height: "100vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <PipelineToolbar />
      <div style={{ flex: 1, overflow: "hidden" }}>
        <PipelineUI />
      </div>
      <RunButton />
    </div>
  );
}

export default App;
