import { parseDiff, Diff, Hunk } from 'react-diff-view'
import 'react-diff-view/style/index.css'
import './GitDiffViewer.css'
import diffText from './examplediff.txt?raw'

const renderFile = ({ oldRevision, newRevision, type, hunks }) => (
  <Diff
    key={oldRevision + '-' + newRevision}
    // viewType="unified"
    viewType="split"
    diffType={type}
    hunks={hunks}

  >
    {(hunks) => hunks.map((hunk) => <Hunk key={hunk.content} hunk={hunk} />)}
  </Diff>
)

const GitDiffViewer = () => {
  const files = parseDiff(diffText)

  return (
    <div className="git-diff-container p-4">
      {files.map(renderFile)}
    </div>
  )
}

export default GitDiffViewer