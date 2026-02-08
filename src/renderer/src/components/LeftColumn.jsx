import { useEffect, useCallback, useState } from 'react'
import { useAppStore } from '../store/appStore'
import RequirementsList from './RequirementsList'
import Intro from './Intro'
import ProgressTab from './ProgressTab'
import GitLogsTab from './GitLogsTab'
import {
  IconFileText,
  IconHistory,
  IconBrandGit,
  IconLayoutSidebarRightCollapse,
  IconLayoutSidebarRightExpand
} from '@tabler/icons-react'
import TabHeaderItem from './TabHeaderItem'
import Tooltip from './Tooltip'

const LeftColumn = () => {
  const folderPath = useAppStore((state) => state.folderPath)
  const hasPrdFile = useAppStore((state) => state.hasPrdFile)
  const setHasPrdFile = useAppStore((state) => state.setHasPrdFile)
  const setPrdItems = useAppStore((state) => state.setPrdItems)
  const isRightColumnCollapsed = useAppStore((state) => state.isRightColumnCollapsed)
  const toggleRightColumn = useAppStore((state) => state.toggleRightColumn)

  const [activeTab, setActiveTab] = useState('requirements')

  // Load prd.json file when folder changes (auto-creates if not exists)
  const loadPrdFile = useCallback(
    async (path) => {
      if (!path) return

      try {
        const prdContent = await window.electron.ipcRenderer.invoke('fs:readPrdFile', path)
        if (prdContent) {
          setHasPrdFile(true)
          setPrdItems(prdContent)
          console.log('prd.json content:', prdContent)
        } else {
          setHasPrdFile(false)
          setPrdItems([])
        }
      } catch (error) {
        setHasPrdFile(false)
        setPrdItems([])
        console.error('Error reading PRD file:', error)
      }
    },
    [setHasPrdFile, setPrdItems]
  )

  useEffect(() => {
    if (folderPath) {
      loadPrdFile(folderPath)
    }
  }, [folderPath, loadPrdFile])

  return (
    <div className="bg-gh-bg p-6 h-full flex flex-col">
      {/* No project message (shown when no folder is selected) */}
      {!folderPath && <Intro />}

      {/* Tab view (shown when folder is selected and prd.json loaded) */}
      {folderPath && hasPrdFile && (
        <>
          {/* Tab headers */}
          <div className="flex justify-between border-b border-gh-border mb-4">
            <div className="flex">
              <TabHeaderItem
                id="requirements"
                activeId={activeTab}
                onClick={setActiveTab}
                tooltipText="Requirements"
                Icon={IconFileText}
                label="Requirement"
              />
              <TabHeaderItem
                id="progress"
                activeId={activeTab}
                onClick={setActiveTab}
                tooltipText="Progress"
                Icon={IconHistory}
                label="Progress"
              />
              <TabHeaderItem
                id="gitLogs"
                activeId={activeTab}
                onClick={setActiveTab}
                tooltipText="Git Logs"
                Icon={IconBrandGit}
                label="Git"
              />
            </div>

            {/* Collapse/Expand Right Column button */}
            {!isRightColumnCollapsed && (
              <button
                onClick={toggleRightColumn}
                className={
                  'p-2 rounded-md text-gh-text-muted hover:text-gh-text hover:bg-gh-surface transition-colors'
                }
              >
                <IconLayoutSidebarRightCollapse size={20} strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-auto">
            {activeTab === 'requirements' && <RequirementsList />}
            {activeTab === 'progress' && <ProgressTab />}
            {activeTab === 'gitLogs' && <GitLogsTab />}
          </div>
        </>
      )}
    </div>
  )
}

export default LeftColumn
