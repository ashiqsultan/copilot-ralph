import { exec } from 'node:child_process'
import { promisify } from 'node:util'

const execAsync = promisify(exec)

// Get git log as structured array of { hash, message }
export async function getGitLog(folderPath, limit = 50) {
  try {
    const { stdout } = await execAsync(`git log --format="%H|||%s" -n ${limit}`, {
      cwd: folderPath
    })
    const commits = stdout
      .trim()
      .split('\n')
      .filter(Boolean)
      .map((line) => {
        const [hash, ...rest] = line.split('|||')
        return { hash, message: rest.join('|||') }
      })
    return { success: true, commits }
  } catch (error) {
    if (error.message.includes('not a git repository')) {
      return { success: false, error: 'Not a git repository', commits: [] }
    }
    console.error('Error getting git log:', error)
    return { success: false, error: error.message, commits: [] }
  }
}

// Get list of files changed in a commit with their status (A/M/D)
export async function getCommitFiles(folderPath, commitHash) {
  try {
    const { stdout } = await execAsync(
      `git diff-tree --no-commit-id -r --name-status ${commitHash}`,
      { cwd: folderPath }
    )
    const files = stdout
      .trim()
      .split('\n')
      .filter(Boolean)
      .map((line) => {
        const [status, ...pathParts] = line.split('\t')
        return { status, path: pathParts.join('\t') }
      })
    return { success: true, files }
  } catch (error) {
    console.error('Error getting commit files:', error)
    return { success: false, error: error.message, files: [] }
  }
}

// Get unified diff for a single file in a commit (compared to its parent)
export async function getFileDiff(folderPath, commitHash, filePath) {
  try {
    // Try to get the parent commit
    let parentHash
    try {
      const { stdout } = await execAsync(`git rev-parse ${commitHash}~1`, { cwd: folderPath })
      parentHash = stdout.trim()
    } catch {
      // No parent — first commit; diff against empty tree
      parentHash = '4b825dc642cb6eb9a060e54bf899d8b2ac167dc8'
    }

    const { stdout } = await execAsync(
      `git diff ${parentHash} ${commitHash} -- "${filePath}"`,
      { cwd: folderPath, maxBuffer: 1024 * 1024 * 10 }
    )
    return { success: true, diff: stdout }
  } catch (error) {
    console.error('Error getting file diff:', error)
    return { success: false, error: error.message, diff: '' }
  }
}

// Check if folder is a git repository
export async function isGitRepository(folderPath) {
  try {
    await execAsync('git rev-parse --is-inside-work-tree', {
      cwd: folderPath
    })
    return true
  } catch {
    return false
  }
}
