import type { IName } from './ToolButton'
type ViewportProps = {
    className?: string,
    activeTool: IName
}

export default function Viewport({ className, activeTool }: ViewportProps) {
    return <div className={className}>
        <h3>Viewport {activeTool}</h3>
    </div>
}