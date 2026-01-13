import { BaseNode } from "../components/BaseNode";

export const NotesNode = (props) => {
  const { id, data } = props;

  const customFields = [
    { label: "Note", name: "note", type: "text", default: "" },
  ];

  const inputHandles = [
    { id: `${id}-input1`, style: { top: "30%" } },
    { id: `${id}-input2`, style: { top: "60%" } },
  ];
  const outputHandles = [{ id: `${id}-output` }];

  // Custom note-style design matching the screenshot
  const noteNodeStyle = {
    background: "#ffffff",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  };

  return (
    <BaseNode
      id={id}
      label="Notes"
      data={data}
      customFields={customFields}
      inputHandles={inputHandles}
      outputHandles={outputHandles}
      nodeStyle={noteNodeStyle}
      className="notes-node"
      borderColor="#e6f0ff"
    />
  );
};
