import ToolButton, { type IName } from "./ToolButton";
import { useState } from "react";

type ToolbarProps = {
  className?: string;
  title?: string;
  activeTool: IName;
};

type Tool = {
  id: string;
  name: IName;
  active?: boolean;
};

const tools: Tool[] = [
  { id: "select", name: "select" },
  { id: "move", name: "move" },
  { id: "rotate", name: "rotate" },
  { id: "scale", name: "scale" },
  { id: "delete", name: "delete" },
];

export default function Toolbar({
  className,
  title = "Annotation Toolbar",
}: ToolbarProps) {
  const [activeTool, setActiveTool] = useState<IName>("select");
  const handleToolClick = (toolId: IName) => {
    setActiveTool(toolId);
  };
  return (
    <div className={className}>
      <h3>{title}</h3>
      {tools.map((tool) => (
        <ToolButton
          key={tool.id}
          name={tool.name}
          active={activeTool === tool.id}
          disabled={false}
          onClick={() => handleToolClick(tool.id as IName)}
        />
      ))}
    </div>
  );
}
