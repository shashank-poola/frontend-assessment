import { BaseNode } from "../components/BaseNode";

export const ChatMessageNode = (props) => {
  const { id, data } = props;

  const customFields = [
    { label: "Message", name: "message", type: "text", default: "" },
    {
      label: "Role",
      name: "role",
      type: "select",
      options: ["user", "assistant", "system"],
      default: "user",
    },
  ];

  const inputHandles = [
    { id: `${id}-message`, style: { top: "30%" } },
    { id: `${id}-context`, style: { top: "60%" } },
  ];
  const outputHandles = [{ id: `${id}-output` }];

  return (
    <BaseNode
      id={id}
      label="Chat Message"
      data={data}
      customFields={customFields}
      inputHandles={inputHandles}
      outputHandles={outputHandles}
      className="items-center justify-center text-center"
      nodeStyle={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}
    />
  );
};
