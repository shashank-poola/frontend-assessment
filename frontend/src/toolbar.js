import { DraggableNode } from "./draggableNode";
import { MdInput } from "react-icons/md";
import { TbRobot } from "react-icons/tb";
import { MdOutlineOutput } from "react-icons/md";
import { RiPuzzleLine } from "react-icons/ri";
import { LuGlobe } from "react-icons/lu";
import { LuNotebookText } from "react-icons/lu";
import { LuMessageSquareMore } from "react-icons/lu";
import { LuFileText } from "react-icons/lu";
import { MdOutlineTextFields } from "react-icons/md"

export const PipelineToolbar = () => {
  return (
    <div className="bg-white">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
          padding: "12px 20px",
          backgroundColor: "white",
        }}
      >
        <DraggableNode type="customInput" label="Input" icon={<MdInput />} />
        <DraggableNode type="llm" label="LLM" icon={<TbRobot />} />
        <DraggableNode
          type="customOutput"
          label="Output"
          icon={<MdOutlineOutput />}
        />
        <DraggableNode type="text" label="Text" icon={<MdOutlineTextFields />} />
        <DraggableNode
          type="numberInput"
          label="Browser Extension"
          icon={<RiPuzzleLine />}
          twoLine={true}
        />
        <DraggableNode
          type="checkboxNode"
          label="HTTP"
          icon={<LuGlobe />}
        />
        <DraggableNode
          type="stringConcatenate"
          label="Notes"
          icon={<LuNotebookText />}
        />
        <DraggableNode
          type="colorPicker"
          label="Chat Message"
          icon={<LuMessageSquareMore />}
          twoLine={true}
        />
        <DraggableNode
          type="multiplierNode"
          label="File"
          icon={<LuFileText />}
        />
      </div>
    </div>
  );
};
