import RequirementsViewItem from './RequirementsViewItem'

const RequirementsView = ({ prdItems, workingItemId, onEdit, onDelete }) => {
  return (
    <div className="space-y-2">
      {prdItems.map((item) => (
        <RequirementsViewItem
          key={item.id}
          item={item}
          workingItemId={workingItemId}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default RequirementsView
