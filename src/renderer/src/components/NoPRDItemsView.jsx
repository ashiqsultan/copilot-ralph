import { IconEdit, IconListCheck, IconPlayerPlay } from '@tabler/icons-react'

const NoPRDItemsView = ({ onCreateClick }) => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="max-w-sm w-full text-center space-y-6">
        <div className="space-y-2">
          <IconEdit size={32} strokeWidth={1.2} className="mx-auto text-gh-text-muted opacity-70" />
          <p className="text-sm text-gh-text-muted">No requirements yet</p>
        </div>

        <div className="space-y-2 pt-1">
          <button
            onClick={onCreateClick}
            className="flex items-start gap-2 cursor-pointer transition-colors bg-none border-none p-0 group"
          >
            <IconEdit size={14} className="text-gh-text-muted mt-0.5 flex-shrink-0 group-hover:text-gh-blue transition-colors" />
            <p className="text-xs text-gh-text-muted leading-relaxed group-hover:text-gh-blue transition-colors">
              Add requirement
            </p>
          </button>
          <div className="flex items-start gap-2">
            <IconListCheck
              size={14}
              className="text-gh-text-muted mt-0.5 flex-shrink-0 opacity-60"
            />
            <p className="text-xs text-gh-text-muted leading-relaxed opacity-80">
              Click Plan to generate a detailed plan
            </p>
          </div>
          <div className="flex items-start gap-2">
            <IconPlayerPlay
              size={14}
              className="text-gh-text-muted mt-0.5 flex-shrink-0 opacity-60"
            />
            <p className="text-xs text-gh-text-muted leading-relaxed opacity-80">
              Click Start to begin execution
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NoPRDItemsView
