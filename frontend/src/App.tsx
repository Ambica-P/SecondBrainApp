import { useState } from 'react'
import Sidebar from './components/Sidebar'
import CardComponent from './components/cardComponent'
import { CreateContentModal } from './components/createContentModal'
import { Button } from './components/ui/Button'
import { PlusIcon, ShareIcon, TwitterIcon, YouTubeIcon } from './icons/Icons'

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <CreateContentModal open={modalOpen} onClose={() => { setModalOpen(false) }} />
      <div className="flex flex-row bg-gray-100 min-h-screen w-screen">
        <div className="w-72 bg-white border-r border-gray-200 " >
          <Sidebar title={"Second Brain"} />
        </div>
        <div className="flex-1 p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h1 className="text-2xl font-bold mb-2 sm:mb-0">All notes</h1>
            <div className="flex gap-2">
              <Button
                startIcon={<PlusIcon/>}
                variant="Primary"
                text="Add Content"
                size="sm"
                onclick={() => setModalOpen(true)}
              />
              <Button
                startIcon={<ShareIcon/>}
                variant="Secondary"
                text="Share Brain"
                size="sm"
                onclick={() => {}}
              />
            </div>
          </div>

          {/* Card Grid */}
          <div className="flex flex-wrap -mx-2">
            <CardComponent
              icon=<YouTubeIcon/>
              title="Project Ideas"
              link="https://youtu.be/w7PkMQyevUo?si=0tTP1TfDVx7fySFb"
              type="youtube"
            />
            <CardComponent
              icon=<TwitterIcon/>
              title="Project Ideas"
              link="https://x.com/sama/status/1952777539052814448"
              type="twitter"
            />
            <CardComponent
              icon=<TwitterIcon/>
              title="Project Ideas"
              link="https://x.com/sama/status/1952777539052814448"
              type="twitter"
            />
            <CardComponent
              icon=<TwitterIcon/>
              title="Project Ideas"
              link="https://x.com/sama/status/1952777539052814448"
              type="twitter"
            />
            <CardComponent
              icon=<TwitterIcon/>
              title="Project Ideas"
              link="https://x.com/sama/status/1952777539052814448"
              type="twitter"
            />
            <CardComponent
              icon=<TwitterIcon/>
              title="Project Ideas"
              link="https://x.com/sama/status/1952777539052814448"
              type="twitter"
            />
            <CardComponent
              icon=<TwitterIcon/>
              title="Project Ideas"
              link="https://x.com/sama/status/1952777539052814448"
              type="twitter"
            />
            <CardComponent
              icon=<TwitterIcon/>
              title="Project Ideas"
              link="https://x.com/sama/status/1952777539052814448"
              type="twitter"
            />
                        <CardComponent
              icon=<TwitterIcon/>
              title="Project Ideas"
              link="https://x.com/sama/status/1952777539052814448"
              type="twitter"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
