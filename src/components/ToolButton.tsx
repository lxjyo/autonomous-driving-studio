export type IName = 'select' | 'move' | 'rotate' | 'scale' | 'delete'

type IToolButtonProps = {
  name: IName
  active: boolean
  disabled?: boolean
  onClick: () => void
}

export default function ToolButton({ name, active, disabled = false, onClick }: IToolButtonProps) {
  return (
    <button
      className={`bg-black px-2 py-1 m-1 text-[14px] text-white cursor-pointer rounded-md ${active ? 'bg-blue-300 text-blue-800!' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {name}
    </button>
  )
}