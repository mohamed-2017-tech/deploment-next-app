import React from 'react'
import Link from 'next/link'

function page() {
  return (
    <div>
        <h1>this About page</h1>
        <Link href="/">
        <button className='bg-blue-500 text-white px-4 py-2 rounded-md mt-4'>Go to Home Page</button>
        </Link>
    </div>

  )
}

export default page