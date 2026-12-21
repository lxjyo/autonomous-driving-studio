
type ViewportProps = {
    className?: string
}

export default function Viewport(props: ViewportProps) {
    return <div className={props.className}>
        <h3>Viewport</h3>
    </div>
}