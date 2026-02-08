import TopBar from './components/TopBar'
import LeftColumn from './components/LeftColumn'
import RightColumn from './components/RightColumn'
import MiniRightColumn from './components/MiniRightColumn'
import CopilotSettings from './components/CopilotSettings'
import { useAppStore } from './store/appStore'

function App() {
  const isRightColumnCollapsed = useAppStore((state) => state.isRightColumnCollapsed)

  return (
    <div className="bg-gh-bg text-gh-text h-screen max-h-screen flex flex-col overflow-hidden">
      <TopBar />
      <CopilotSettings />

      <div className="flex w-full flex-1 min-h-0 overflow-hidden">
        <div className={`${isRightColumnCollapsed ? 'flex-1' : 'w-[60%]'} h-full overflow-y-auto`}>
          <LeftColumn />
        </div>

        {isRightColumnCollapsed ? (
          <MiniRightColumn />
        ) : (
          <div className="w-[40%] h-full flex">
            <RightColumn />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
