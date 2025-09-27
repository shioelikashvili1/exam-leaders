import React from 'react'
import Quiz from "./components/Quiz"
import Result from "./components/Result"
import quizzes from "./data.json"


export default function App() {
  const [step, setStep] = useState(0)
  const [score, setScore] = useState(0)

const handleAnswer = (isCorrect) => {
  if (isCorrect) setScore(score + 1);
  setStep(step + 1)
}
  return (
 
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
      <div className='max-w-xl w-full bg-white p-6 rounded-lg shadow'>
        {step < quizzes.length ? (
          <Quiz
            question = {quizzes[step]}
            onAnswer = {handleAnswer}
            step = {step}
            total = {quizzes.length}
          />
           ) : (
             <Result score = {score} total={quizzes.length} />

           )}
           </div>
    </div>

          
    
  )
}
