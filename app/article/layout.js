import React from 'react'

function layout({ children }) {
  return (
    <div className='p-4 border-2 border-blue-500 m-4'>
        <h1 className='text-2xl font-bold mb-4'>This is Article Layout</h1>
        {children}
        
        </div>
  )
}

export default layout