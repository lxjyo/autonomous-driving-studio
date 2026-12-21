import Panel from "./Panel";
type PropertiesProps = {
  className?: string;
};

export default function Properties(props: PropertiesProps) {
  return (
    <Panel title="Properties" className={props.className}>
      <p>Object ID: 001</p>
      <p>Object Type: Vehicle</p>
      <p>Position: Annotating</p>
      <p>Rotation: Annotating</p>
    </Panel>
  );
}
