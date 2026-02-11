import { useState, useCallback } from "react"
import QUESTIONS from '../questions.js'
import QuizCompleteImg from '../assets/quiz-complete.png'
import Question from "./Question.jsx"
import Summary from "./Summary.jsx"

export default function Quiz() {

    // const [answerState, setAnswerState] = useState('')
    const [userAnswers, setUserAnswers] = useState([])

    const activeQuestionIndex = userAnswers.length;

    const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

    const handleSelectAnswer = useCallback(
        function handleSelectAnswer(selectedAnswer) {
            // setAnswerState('answered')
            setUserAnswers((prevAnswer) => {
                return [...prevAnswer, selectedAnswer]
            })
        }, [])

    const handleSkipAnswer = useCallback(() => {
        handleSelectAnswer(null)
    }, [handleSelectAnswer])

    if (quizIsComplete) {
        return <Summary userAnswers={userAnswers}/>
    }

    return (
        <div id="quiz">
            <Question
                key={activeQuestionIndex}
                Index={activeQuestionIndex}
                onSelectAnswer={handleSelectAnswer}
                onSkipAnswer={handleSkipAnswer}
            />
        </div>
    )
}