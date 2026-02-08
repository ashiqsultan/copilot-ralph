import { execSync } from 'node:child_process'
import { getShellPath } from './getShellpath'

// Helper function to check if VSCode is available in PATH
export function isVSCodeAvailable() {
  try {
    const shellPath = getShellPath()
    const command = process.platform === 'win32' ? 'where code' : 'which code'

    execSync(command, {
      encoding: 'utf8',
      env: { ...process.env, PATH: shellPath },
      timeout: 5000
    })

    return true
  } catch (error) {
    return false
  }
}

// Helper function to open folder in VSCode
export function openInVSCode(folderPath) {
  try {
    const shellPath = getShellPath()
    execSync(`code "${folderPath}"`, {
      encoding: 'utf8',
      env: { ...process.env, PATH: shellPath },
      timeout: 5000
    })
    return { success: true }
  } catch (error) {
    console.error('Error opening folder in VSCode:', error)
    return { success: false, error: error.message }
  }
}
