import { BaseNode } from "../components/BaseNode";

export const BrowserExtensionNode = (props) => {
  const { id, data } = props;

  const customFields = [
    { label: "Extension ID", name: "extensionId", type: "text", default: "" },
    { label: "Action", name: "action", type: "text", default: "" },
  ];

  const inputHandles = [
    { id: `${id}-input1`, style: { top: "30%" } },
    { id: `${id}-input2`, style: { top: "60%" } },
  ];
  const outputHandles = [{ id: `${id}-output` }];

  return (
    <BaseNode
      id={id}
      label="Browser Extension"
      data={data}
      customFields={customFields}
      inputHandles={inputHandles}
      outputHandles={outputHandles}
    />
  );
};
