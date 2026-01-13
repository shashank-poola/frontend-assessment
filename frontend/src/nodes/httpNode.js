import { BaseNode } from "../components/BaseNode";

export const HTTPNode = (props) => {
  const { id, data } = props;

  const customFields = [
    { label: "URL", name: "url", type: "text", default: "" },
    {
      label: "Method",
      name: "method",
      type: "select",
      options: ["GET", "POST", "PUT", "DELETE"],
      default: "GET",
    },
    { label: "Headers", name: "headers", type: "text", default: "" },
  ];

  const inputHandles = [
    { id: `${id}-url`, style: { top: "25%" } },
    { id: `${id}-headers`, style: { top: "50%" } },
    { id: `${id}-body`, style: { top: "75%" } },
  ];
  const outputHandles = [{ id: `${id}-output` }];

  return (
    <BaseNode
      id={id}
      label="HTTP"
      data={data}
      customFields={customFields}
      inputHandles={inputHandles}
      outputHandles={outputHandles}
    />
  );
};
