import { useAppStore } from '../store/appStore'
import { IconLayoutSidebarRightExpand } from '@tabler/icons-react'
import Tooltip from './Tooltip'

const MiniRightColumn = () => {
  const isRunning = useAppStore((state) => state.isRunning)
  const isPlanRunning = useAppStore((state) => state.isPlanRunning)
  const toggleRightColumn = useAppStore((state) => state.toggleRightColumn)

  // Get status dot color class based on status (same as RightColumn)
  const getStatusDotClass = () => {
    if (isRunning || isPlanRunning) return 'bg-gh-yellow animate-pulse'
    return 'bg-gh-text-subtle'
  }

  const getStatusText = () => {
    if (isPlanRunning) return 'Planning'
    if (isRunning) return 'Running'
    return 'Idle'
  }

  return (
    <div className="bg-gh-bg flex flex-col items-center border-l border-gh-border p-3 gap-4">
      {/* Expand button */}
      <Tooltip text="Expand Panel" position="left">
        <button
          onClick={toggleRightColumn}
          className="p-2 rounded-md text-gh-text-muted hover:text-gh-text hover:bg-gh-surface transition-colors"
        >
          <IconLayoutSidebarRightExpand size={28} strokeWidth={1.5} />
        </button>
      </Tooltip>

      {/* Status indicator */}
      <Tooltip text={getStatusText()} position="left">
        <div className={`w-4 h-4 rounded-full ${getStatusDotClass()}`} />
      </Tooltip>
    </div>
  )
}

export default MiniRightColumn
