import { parseDiff, Diff, Hunk } from 'react-diff-view'
import 'react-diff-view/style/index.css'
import './GitDiffViewer.css'

const renderFile = ({ oldRevision, newRevision, type, hunks }) => (
  <Diff
    key={oldRevision + '-' + newRevision}
    viewType="split"
    diffType={type}
    hunks={hunks}
  >
    {(hunks) => hunks.map((hunk) => <Hunk key={hunk.content} hunk={hunk} />)}
  </Diff>
)

const GitDiffViewer = ({ diffText }) => {
  if (!diffText) {
    return <div className="text-gh-text-muted text-sm p-4">No diff to display.</div>
  }

  const files = parseDiff(diffText)

  return (
    <div className="git-diff-container p-4">
      {files.map(renderFile)}
    </div>
  )
}

export default GitDiffViewer