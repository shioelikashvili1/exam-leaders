import React from 'react'

export default function Quiz({ question, onAnswer, step, total}) {
  return (
    <div>
        <h2 className='text-xl font-semibold mb-4'>
          {step + 1}/{total} - {question.question}
        </h2>
        <div className='space-y-2'>

            {question.options.map((option) =>(
                <button
                    key={option}
                    onClick={() => onAnswer(option === quetion.answer)}
                    className='w-full p-3 border rounded-lg hover:bg-gray-100 text-left'
                >
                 {option}   
                </button>

            ))}


        </div>

    </div>
  )
}
