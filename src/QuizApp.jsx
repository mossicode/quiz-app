import React, { useRef, useState } from 'react'
 import { data } from './data';
 import { data1 } from './data';
 
 import "./quizApp.css"
function QuizApp() {
    let [index, setIndex]=useState(0);
    let [question, setQuestion]=useState(data[index])
    let [lock, setLock]=useState(false);
    let [score, setScore]=useState(0);
    let [incorrect, setIncorrect]=useState(0);
    let [result, setResult]=useState(false);
    const [changeQuestion, setChangeQuestion]=useState(false);

    let option1 = useRef(null)
    let option2 = useRef(null)
    let option3 = useRef(null)
    let option4 = useRef(null)
    let option_array=[option1, option2, option3, option4]

    const chekAns = (e, ans) =>{
      if(lock===false){
          if(question.ans===ans){
            e.target.classList.add("correct")
            setLock(true)
            setScore(prev=>prev+1)
        }else{
             e.target.classList.add("wrong")
             setLock(true)
             setIncorrect(prev=>prev+1)
             option_array[question.ans-1].current.classList.add("correct")
        }
      }
    }
    const next = ()=> {
        if (lock===true){
          if(!changeQuestion){
             if(index === data.length-1){
                setResult(true)
                return 0
              }
                setIndex(++index);
                setQuestion(data[index])
                setLock(false)
                option_array.map((option)=>{
                  option.current.classList.remove("wrong")
                  option.current.classList.remove("correct")
                })
        }else{
             if(index === data1.length-1){
                setResult(true)
                return 0
              }
                setIndex(++index);
                setQuestion(data1[index])
                setLock(false)
                option_array.map((option)=>{
                  option.current.classList.remove("wrong")
                  option.current.classList.remove("correct")
                })
        }
        }
    }
    const reset = () =>{
      setIndex(0)
      setScore(0);
      setIncorrect(0);
      setLock(false);
      setResult(false)
      setChangeQuestion(true)
        if(score > (data.length) /2){
          setQuestion(data1[0])
        }else{
          setQuestion(data[0])
          setChangeQuestion(false)
        }
        
      
    } 
  return (
    <div className='w-1/2 max-md:w-10/12 m-auto mt-[30px] bg-white text-black flex flex-col gap-5 rounded-xl px-10 py-3 max-md:px-3 max-md:py-2 max-md:gap-3'>
      <h1>Quiz App</h1>
      <hr className='h-[2px] border-0 bg-[#707070]' />
      {
        result ? <></> : <>
              
      <h2 className='font-medium text-[20px] max-md:text-base'><span className='font-extrabold text-2xl'>{index+1}</span>. {question.question}</h2>
      <ul >
        <li ref={option1} onClick={(e)=>chekAns(e, 1)} className='flex items-center h-[50px] ps-4 border border-[#686868] rounded-lg mb-3 text-base cursor-pointer max-md:text-xs max-md:h-9 max-md:mb-2'>{question.option1}</li>
        <li ref={option2}  onClick={(e)=>chekAns(e, 2)} className='flex items-center h-[50px] ps-4 border border-[#686868] rounded-lg mb-3 text-base cursor-pointer max-md:text-xs max-md:h-9 max-md:mb-2' >{question.option2}</li>
        <li ref={option3}  onClick={(e)=>chekAns(e, 3)} className='flex items-center h-[50px] ps-4 border border-[#686868] rounded-lg mb-3 text-base cursor-pointer max-md:text-xs max-md:h-9 max-md:mb-2'>{question.option3}</li>
        <li ref={option4}  onClick={(e)=>chekAns(e, 4)} className='flex items-center h-[50px] ps-4 border border-[#686868] rounded-lg mb-0 text-base cursor-pointer max-md:text-xs max-md:h-9 max-md:mb-2'>{question.option4}</li>
      </ul>
      <button onClick={next} className='border h-10 rounded-lg m-auto w-60 text-2xl font-medium bg-[#553f9a] text-[#fff] max-md:h-8 max-md:text-xl '>Next</button>
      <div className='index m-auto'>{index+1} of {changeQuestion ?  data1.length : data.length} questions</div>
        </>
      }
      {
        result ? <>
        <h1>you scored {score} out of {changeQuestion ?  data1.length : data.length}</h1>
        { score > incorrect ? 
          <>
              <p className='font-medium text-green-600'>You win and you can go the next level</p>
            </> : <>
              <p className='text-red-600 font-medium'>your wrong answers were {incorrect}</p>
          </>
        }
      <button onClick={reset} className='border h-10 rounded-lg m-auto w-60 text-2xl font-medium bg-[#553f9a] text-[#fff] max-md:h-8 max-md:text-xl '>{ score > incorrect ? "Next Level" : "Try Again" } </button>
        </> :<></>
      }
    </div>
  )
}

export default QuizApp
