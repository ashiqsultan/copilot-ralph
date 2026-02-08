import { useEffect, useState } from 'react'
import { useAppStore } from '../store/appStore'
import { IconChevronLeft } from '@tabler/icons-react'
import GitDiffViewer from './GitDiffViewer'

const genSmallCommitMsg = (selectedCommit) =>
  selectedCommit.hash.slice(0, 7) + selectedCommit.message

const GitLogsTab = () => {
  const folderPath = useAppStore((state) => state.folderPath)
  const [commits, setCommits] = useState([])
  const [gitError, setGitError] = useState('')

  // Drill-down state
  const [selectedCommit, setSelectedCommit] = useState(null)
  const [commitFiles, setCommitFiles] = useState([])
  const [filesLoading, setFilesLoading] = useState(false)

  const [selectedFile, setSelectedFile] = useState(null)
  const [fileDiff, setFileDiff] = useState('')
  const [diffLoading, setDiffLoading] = useState(false)

  useEffect(() => {
    if (folderPath) {
      loadGitLogs()
    }
  }, [folderPath])

  const loadGitLogs = async () => {
    try {
      const result = await window.electron.ipcRenderer.invoke('git:getLog', folderPath)
      if (result.success) {
        setCommits(result.commits)
        setGitError('')
      } else {
        setCommits([])
        setGitError(result.error || 'Failed to load git logs')
      }
    } catch (error) {
      console.error('Error loading git logs:', error)
      setCommits([])
      setGitError('Failed to load git logs')
    }
    // Reset drill-down state on refresh
    setSelectedCommit(null)
    setCommitFiles([])
    setSelectedFile(null)
    setFileDiff('')
  }

  const handleCommitClick = async (commit) => {
    setSelectedCommit(commit)
    setSelectedFile(null)
    setFileDiff('')
    setFilesLoading(true)
    try {
      const result = await window.electron.ipcRenderer.invoke(
        'git:getCommitFiles',
        folderPath,
        commit.hash
      )
      if (result.success) {
        setCommitFiles(result.files)
      } else {
        setCommitFiles([])
        setGitError(result.error || 'Failed to load commit files')
      }
    } catch (error) {
      console.error('Error loading commit files:', error)
      setCommitFiles([])
    }
    setFilesLoading(false)
  }

  const handleFileClick = async (file) => {
    setSelectedFile(file)
    setDiffLoading(true)
    try {
      const result = await window.electron.ipcRenderer.invoke(
        'git:getFileDiff',
        folderPath,
        selectedCommit.hash,
        file.path
      )
      if (result.success) {
        setFileDiff(result.diff)
      } else {
        setFileDiff('')
        setGitError(result.error || 'Failed to load file diff')
      }
    } catch (error) {
      console.error('Error loading file diff:', error)
      setFileDiff('')
    }
    setDiffLoading(false)
  }

  const handleBack = () => {
    if (selectedFile) {
      setSelectedFile(null)
      setFileDiff('')
    } else if (selectedCommit) {
      setSelectedCommit(null)
      setCommitFiles([])
    }
  }

  const statusLabel = (status) => {
    switch (status) {
      case 'A':
        return <span className="text-green-400 text-xs font-mono mr-2">added</span>
      case 'D':
        return <span className="text-red-400 text-xs font-mono mr-2">deleted</span>
      case 'M':
        return <span className="text-yellow-400 text-xs font-mono mr-2">modified</span>
      default:
        return <span className="text-gh-text-muted text-xs font-mono mr-2">{status}</span>
    }
  }

  // Breadcrumb
  const renderBreadcrumb = () => {
    if (!selectedCommit) return null
    return (
      <div className="flex items-center gap-1 mb-3">
        <button
          onClick={handleBack}
          className="text-gh-text-secondary hover:text-gh-text-primary transition-colors flex items-center gap-0.5 text-sm cursor-pointer"
        >
          <IconChevronLeft size={14} />
          {selectedFile ? 'Files' : 'Commit'}
        </button>
        <span className="text-gh-text-muted text-xs truncate">
          / {selectedCommit.hash.slice(0, 7)} {selectedCommit.message}
          {selectedFile && ` / ${selectedFile.path}`}
        </span>
      </div>
    )
  }

  // --- Diff view ---
  if (selectedFile) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gh-text-secondary text-sm">File Diff</span>
          <button
            onClick={loadGitLogs}
            className="text-xs bg-gh-green hover:bg-gh-green-hover text-white px-3 py-1 rounded"
          >
            Refresh
          </button>
        </div>
        {renderBreadcrumb()}
        {diffLoading ? (
          <div className="text-gh-text-muted text-sm">Loading diff...</div>
        ) : (
          <div className="flex-1 overflow-auto rounded-md">
            <GitDiffViewer diffText={fileDiff} />
          </div>
        )}
      </div>
    )
  }

  // --- Files list view ---
  if (selectedCommit) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gh-text-secondary text-sm">Changed Files</span>
          <button
            onClick={loadGitLogs}
            className="text-xs bg-gh-green hover:bg-gh-green-hover text-white px-3 py-1 rounded cursor-pointer"
          >
            Refresh
          </button>
        </div>
        {renderBreadcrumb()}
        {filesLoading ? (
          <div className="text-gh-text-muted text-sm">Loading files...</div>
        ) : commitFiles.length === 0 ? (
          <div className="text-gh-text-muted text-sm">No files changed in this commit.</div>
        ) : (
          <ul className="flex-1 overflow-auto space-y-2">
            {commitFiles.map((file) => (
              <li key={file.path}>
                <button
                  onClick={() => handleFileClick(file)}
                  className="w-full text-left px-3 py-2.5 rounded-md border border-gh-border hover:border-gh-blue hover:bg-gh-surface text-sm text-gh-text-primary font-mono truncate transition-all cursor-pointer"
                >
                  {statusLabel(file.status)}
                  {file.path}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  // --- Commits list view ---
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gh-text-secondary text-sm">Git Commit History</span>
        <button
          onClick={loadGitLogs}
          className="text-xs bg-gh-green hover:bg-gh-green-hover text-white px-3 py-1 rounded"
        >
          Refresh
        </button>
      </div>
      {gitError ? (
        <div className="text-red-400 text-sm">{gitError}</div>
      ) : commits.length === 0 ? (
        <div className="text-gh-text-muted text-sm">No commits found.</div>
      ) : (
        <ul className="flex-1 overflow-auto space-y-2">
          {commits.map((commit) => (
            <li key={commit.hash}>
              <button
                onClick={() => handleCommitClick(commit)}
                className="w-full text-left px-3 py-2.5 rounded-md border border-gh-border hover:border-gh-blue hover:bg-gh-surface text-sm text-gh-text-primary transition-all cursor-pointer"
              >
                <span className="text-gh-text-muted font-mono mr-2">{commit.hash.slice(0, 7)}</span>
                {commit.message}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default GitLogsTab
