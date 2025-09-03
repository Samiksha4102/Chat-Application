import React from 'react'
import Sidebar from './Sidebar'
import MessageContainer from './MessageContainer'


function HomePage() {
  return (
     <div className="h-[calc(100vh-100px)] flex rounded-lg overflow-hidden bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-10">
      <Sidebar />
      <MessageContainer />
    </div>

  )
}

export default HomePage