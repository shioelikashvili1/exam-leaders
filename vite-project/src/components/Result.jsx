import React from 'react'

export default function Result({score, total}) {
  return (
    <div className="text-center">
        <h2 className='text-2xl font-bold mb-4'>Result</h2>
        <p className='text-lg mb-4'>
            your Result <span className='font-semibold'>{score}</span>/{total}
        </p>
        <button
        onClick={() => window.location.reload()}
        className='px-4 py-2 bg-blue-600 text-white rounded-lg'
        >
            start again
        </button>


    </div>
  )
}
