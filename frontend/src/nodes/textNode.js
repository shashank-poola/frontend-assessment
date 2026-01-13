import { Textarea } from "@nextui-org/react";
import { useState, useEffect } from "react";
import { Handle, Position } from "reactflow";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "");
  const [handles, setHandles] = useState([]);

  const defaultHandleStyle = {
    background: "#fff",
    width: "15px",
    height: "15px",
    border: "1px solid #93C5FD",
  };

  const handleTextChange = (e) => {
    const text = e.target.value;
    setCurrText(text);
    updateHandlesForVariables(text);
  };

  const updateHandlesForVariables = (text) => {
    const regex = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;
    const matches = [...text.matchAll(regex)];


    const newHandles = matches.map((match, index) => ({
      id: `${id}-${match[1]}`,
      variable: match[1],
      style: { top: `${(index + 1) * 15}%` },
    }));

    setHandles(newHandles);
  };

  useEffect(() => {
    updateHandlesForVariables(currText);
  }, []);

  return (
    <div
      className={`px-5 py-4 w-80 border-2 bg-white flex flex-col gap-2 border-[#93C5FD] shadow-lg rounded-2xl transition-transform transition-shadow duration-150 hover:-translate-y-0.5 hover:shadow-xl`}
      style={{ fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}
    >
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        className="bg-white w-3 h-3 rounded-full border-1 border-[#93C5FD]"
        style={defaultHandleStyle}
      />
      <div>
        <Textarea
          label="Prompt"
          placeholder="Enter text with variables like {{context}}"
          value={currText}
          onChange={handleTextChange}
          variant="bordered"
          radius="full"
          className="w-full h-full text-xl"
        />
      </div>

      {/* render handler and variables */}
      {handles.map((handle, index) => (
        <div
          key={handle.id}
          style={{ position: "absolute", left: 0, top: handle.style.top }}
        >
          <Handle
            type="target"
            position={Position.Left}
            id={handle.id}
            className="bg-white w-3 h-3 rounded-full border-1 border-[#93C5FD]"
            style={defaultHandleStyle}
          />
          <div
            style={{
              position: "relative",
              top: "10px",
              left: "-35px",
              fontSize: "12px",
              color: "gray",
              width: "100px",
            }}
          >
            {handle.variable}
          </div>
        </div>
      ))}
    </div>
  );
};
