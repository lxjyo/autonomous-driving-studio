import ToolButton, { type IName } from "./ToolButton";

type ToolbarProps = {
  className?: string;
  title?: string;
  activeTool: IName;
  onUpdateTool?: (toolId: IName) => void;
};

type Tool = {
  id: IName;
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
  activeTool,
  onUpdateTool,
}: ToolbarProps) {
  return (
    <div className={className}>
      <h3>{title}</h3>
      {tools.map((tool) => (
        <ToolButton
          key={tool.id}
          name={tool.name}
          active={activeTool === tool.id}
          disabled={false}
          onClick={() => onUpdateTool?.(tool.id)}
        />
      ))}
    </div>
  );
}
