import { Handle, Position } from "reactflow";
import { useState, useEffect } from "react";
import FieldRenderer from "./FieldRenderer";

export const BaseNode = ({
  id,
  label,
  data = {},
  customFields = [],
  inputHandles = [],
  outputHandles = [],
  nodeStyle = {},
  handleStyle = {},
  children,
  className = null,
  borderColor = null,
}) => {
  const [nodeData, setNodeData] = useState(data);

  const defaultHandleStyle = {
    background: "#ffffff",
    width: "15px",
    height: "15px",
    border: borderColor ? `2px solid ${borderColor}` : "1px solid #93C5FD",
  };

  // Default value for the nodes
  useEffect(() => {
    const defaultData = {};
    customFields.forEach((field) => {
      if (!nodeData[field.name]) {
        if (field.name.includes("Name")) {
          // Default naming logic for fields like 'inputName' or 'outputName'
          defaultData[field.name] = id.replace(
            `custom${label}-`,
            `${label.toLowerCase()}_`
          );
        } else {
          defaultData[field.name] = field.default || "";
        }
      }
    });

    setNodeData((prevData) => ({ ...prevData, ...defaultData }));
  }, [id]);

  const handleInputChange = (fieldName, value) => {
    setNodeData({...nodeData, [fieldName]: value});
  };

  return (
    <div
      className={`px-5 py-4 w-80 border-2 bg-white flex flex-col gap-2 shadow-lg rounded-2xl transition-transform transition-shadow duration-150 hover:-translate-y-0.5 hover:shadow-xl ${className} ${borderColor ? '' : 'border-[#93C5FD]'}`}
      style={{...nodeStyle, ...(borderColor && { borderColor })}}>
      <div>
        <span className="text-lg font-semibold text-[#4F46E5]" style={{ fontFamily: "Inter" }}>{label}</span>
      </div>

      {children && <div>{children}</div>}

      <div className="flex flex-col gap-4">
        {customFields?.map((field, index) => (
          <FieldRenderer
            key={index}
            field={field}
            value={nodeData[field.name]}
            onChange={handleInputChange}
            label={field.label}
          />
        ))}

      </div>
      {inputHandles?.map((handle, index) => (
        <Handle
          key={`${id}-input-${index}`}
          type="target"
          position={Position.Left}
          id={handle.id}
          style={{ ...handleStyle, ...handle.style, ...defaultHandleStyle }}
          className="bg-white w-3 h-3 rounded-full border-1 border-[#93C5FD]"
        />
      ))}
      {outputHandles?.map((handle, index) => (
        <Handle
          key={`${id}-output-${index}`}
          type="source"
          position={Position.Right}
          id={handle.id}
          className="bg-white w-3 h-3 rounded-full border-1 border-[#93C5FD]"
          style={{ ...handleStyle, ...handle.style, ...defaultHandleStyle }}
        />
      ))}
    </div>
  );
};
