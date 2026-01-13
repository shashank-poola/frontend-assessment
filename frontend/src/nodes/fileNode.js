import { BaseNode } from "../components/BaseNode";

export const FileNode = (props) => {
  const { id, data } = props;

  const customFields = [
    { label: "File Path", name: "filePath", type: "text", default: "" },
    {
      label: "File Type",
      name: "fileType",
      type: "select",
      options: ["text", "json", "csv", "image"],
      default: "text",
    },
  ];

  const inputHandles = [
    { id: `${id}-path`, style: { top: "30%" } },
    { id: `${id}-content`, style: { top: "60%" } },
  ];
  const outputHandles = [{ id: `${id}-output` }];

  return (
    <BaseNode
      id={id}
      label="File"
      data={data}
      customFields={customFields}
      inputHandles={inputHandles}
      outputHandles={outputHandles}
    />
  );
};
