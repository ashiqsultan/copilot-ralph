import RequirementsViewItem from './RequirementsViewItem'
import { IconEdit, IconListCheck, IconPlayerPlay } from '@tabler/icons-react'

const NoItemsView = () => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="max-w-sm w-full text-center space-y-6">
        <div className="space-y-2">
          <IconEdit size={32} strokeWidth={1.2} className="mx-auto text-gh-text-muted opacity-70" />
          <p className="text-sm text-gh-text-muted">No requirements yet</p>
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex items-start gap-2">
            <IconEdit size={14} className="text-gh-text-muted mt-0.5 flex-shrink-0 opacity-60" />
            <p className="text-xs text-gh-text-muted leading-relaxed opacity-80">
              Create requirements using the input above
            </p>
          </div>
          <div className="flex items-start gap-2">
            <IconListCheck size={14} className="text-gh-text-muted mt-0.5 flex-shrink-0 opacity-60" />
            <p className="text-xs text-gh-text-muted leading-relaxed opacity-80">
              Click Plan to generate a detailed plan
            </p>
          </div>
          <div className="flex items-start gap-2">
            <IconPlayerPlay size={14} className="text-gh-text-muted mt-0.5 flex-shrink-0 opacity-60" />
            <p className="text-xs text-gh-text-muted leading-relaxed opacity-80">
              Click Start to begin execution
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const RequirementsView = ({ prdItems, workingItemId, onEdit, onDelete }) => {
  return (
    <div className="space-y-2">
      {prdItems.length === 0 ? (
        <NoItemsView />
      ) : (
        prdItems.map((item) => (
          <RequirementsViewItem
            key={item.id}
            item={item}
            workingItemId={workingItemId}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  )
}

export default RequirementsView
