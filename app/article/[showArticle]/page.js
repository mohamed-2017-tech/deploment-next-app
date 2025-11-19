'use client'
import { useParams } from 'next/navigation';
import React, { use } from 'react'

function page({ params }) {
    console.log(params);
    
  const { showArticle } = useParams()  
  return (
        
    <div className="p-4 bg-gray-200 flex gap-4">
      <h1>this is Article {showArticle}</h1>
    </div>
  )
}

export default page