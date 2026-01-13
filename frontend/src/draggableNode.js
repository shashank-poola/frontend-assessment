// draggableNode.js

export const DraggableNode = ({ type, label, icon, twoLine = false }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  const renderLabel = () => {
    if (twoLine && label.includes(" ")) {
      const words = label.split(" ");
      return (
        <span className="text-sm font-medium leading-tight">
          {words[0]}
          <br />
          {words.slice(1).join(" ")}
        </span>
      );
    }
    return <span className="text-sm font-medium">{label}</span>;
  };

  return (
    <div
      className={`text-gray-700 border border-gray-200 rounded-xl min-w-24 min-h-20 gap-2 cursor-grab bg-white flex items-center justify-center flex-col px-4 py-3 shadow-sm transition-transform transition-shadow duration-150 hover:-translate-y-0.5 hover:shadow-lg hover:border-[#4F46E5] hover:bg-[#EEF2FF] hover:text-[#4F46E5] ${type}`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center' }}
    >
      <span className="text-2xl flex items-center justify-center">{icon}</span>
      <div className="flex items-center justify-center text-center w-full">
        {renderLabel()}
      </div>
    </div>
  );
};
