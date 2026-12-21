import Panel from "./Panel";
import type { IName } from './ToolButton';
type PropertiesProps = {
  className?: string;
  activeTool: IName
};

export default function Properties({ className, activeTool }: PropertiesProps) {
  return (
    <Panel title="Properties" className={className}>
      <p>Object ID: 001</p>
      <p>Object Type: Vehicle</p>
      <p>Position: Annotating</p>
      <p>Rotation: Annotating</p>
      <p>Active Tool: {activeTool}</p>
    </Panel>
  );
}
