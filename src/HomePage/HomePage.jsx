import { GiMatterStates } from "react-icons/gi"
import Header from "../Header/Header"
import styles from "./HomePage.module.css"
import { useState,createContext,useContext,useRef,useEffect, forwardRef} from "react"
import { createPortal } from "react-dom"
import { useNavigate } from "react-router"
import { TbCurrentLocation, TbRuler2 } from "react-icons/tb"

const buttonContext = createContext()
export const homePageContext = createContext()


export function HomePageProvider({children}){
    const [started,setStarted] = useState(false)
    const [finished,setFinished] = useState(false)
    const [text,setText] = useState('')
    const [wiped,setWiped] = useState(false)
    const [typed,setTyped] = useState('')
    const [correctChars,setCorrectChars] = useState([])
    const [wrongChars,setWrongChars] = useState([])
    const [accuracy,setAccuracy] = useState('0%')
    const [wpm,setWpm] = useState(0)
    const [timed,setTimed] = useState(null)
    const states = {
        'startState':{started,setStarted},
        'finishedState':{finished,setFinished},
        'textState':{text,setText},
        'wipedState':{wiped,setWiped},
        'typedState':{typed,setTyped},
        'correctState':{correctChars,setCorrectChars},
        'wrongState':{wrongChars,setWrongChars},
        'accuracyState':{accuracy,setAccuracy},
        'wpmState':{wpm,setWpm},
        'timedState':{timed,setTimed}
    }
    return(
        <homePageContext.Provider value={states}>
            {children}
        </homePageContext.Provider>
    )
}

// export function TextProvider({children}){
//     const [text,setText] = useState('')
//     return(
//     <textContext.Provider value={{text,setText}}>
//         {children}
//     </textContext.Provider>
//     //This function provides the text that should be typed to other components 

// )
// }

export function ButtonProvider({children}){
    const buttonRef = useRef(null)
    return(
        <buttonContext.Provider value={buttonRef}>
            {children}
        </buttonContext.Provider>
        )
}


function Stats({title,value,color}){
    const style = {
        'color':color,
        'fontWeight': '700',
        'fontSize':'18px',
    }
    return(
        <div className={styles.stats}>
            <p className={styles.title}>{title}</p>
            <p style={style}>{value}</p>
        </div>
      
    ) //This handles the wpm,error,time values 
}

async function getText(difficulty){
    let response = await fetch('/src/data.json')
    let data = await response.json()
    return data[difficulty]
}

async function setDifficulty(value,setSelected,setText,setWiped,restart=false,setTimed,setSecond,timed,setClicked){
    //This whole function checks first if it's a restart button if it is it just changes the index of current value text
    //If it's not it changes the alue based on the difficulty
    restart === false ? setSelected(value):null
    console.log(`Timed: ${timed}`)
    if(setTimed !== null ){
        value === 'Passage' ? setTimed(false):setTimed(true)
        timed ? setSecond('00'):setSecond(60)
        return null
    }
    if(setClicked!==null){
        setClicked(false)
    }
    let difficultyValues = await getText(value.toLowerCase())
    let difficultyLength = difficultyValues.length - 1
    let randomIndex = Math.floor(Math.random() * difficultyLength) //Formula that generates a random index
    let currentText = difficultyValues[randomIndex].text
    setText(currentText)
    timed ? setSecond(60):setSecond('00')
    document.getElementById('textarea').value = '' //use Ref instead
    setWiped(true)
    //TODO Restart button not affecting time as it
    
}

const Button = forwardRef(({value,selected,setSelected,setText,setWiped,setTimed=null,timed=null,setSecond=null,setClicked=null},ref) => 
    {return <button ref={ref} className={selected === value ? styles.activeBtn:styles.btn} 
    onClick={(e)=>setDifficulty(value,setSelected,setText,setWiped,false,setTimed,setSecond,timed,setClicked)}>{value}</button>})

function Modal(){
    const {started,setStarted} = useContext(homePageContext).startState
    if(started){
        return null
    }
    return createPortal(
        <div className={styles.modal}>
            <button onClick={()=>{setStarted(true)}}>Start Typing Test</button>
            <p>Or click the text and start typing</p>
        </div>,document.body
    )
}

function Difficulty({selected,setSelected,setSecond,timed,setClicked}){
    const states = useContext(homePageContext)
    const {text,setText} =states.textState
    const {wiped,setWiped} = states.wipedState
    const {started,setStarted} = states.startState

    const buttonRef = useContext(buttonContext)

    useEffect(()=>{
       buttonRef.current?.click() //This is used so the easy button can be clicked on mount
    },[])
    setWiped(false)
    return(
            <div className={styles.difficulty}>
                <p>Difficulty:</p>
                <div className={styles.btnContainer}>
                    <Button value={'Easy'} selected={selected} setSelected={setSelected} setText={setText} setWiped={setWiped} setSecond={setSecond} timed={timed} setClicked={setClicked} ref={started ? buttonRef:null}/>
                    <Button value={'Medium'} selected={selected} setSelected={setSelected} setText={setText} setWiped={setWiped} setSecond={setSecond} timed={timed} setClicked={setClicked} />
                    <Button value={'Hard'} selected={selected} setSelected={setSelected} setText={setText} setWiped={setWiped} setSecond={setSecond} timed={timed} setClicked={setClicked}  ref={started ? null : buttonRef}/>
                </div>
            </div>)
}

function Mode({setTimed,timed,setSecond}){
    const[selected,setSelected] = useState('')
    const timedRef = useRef(null)
    const {started,setStarted} = useContext(homePageContext).startState

    useEffect(()=>{
        started ? timedRef.current?.click():null
    },[started])
    return(
        <div className={styles.difficulty}>
            <p>Mode:</p>
            <div className={styles.btnContainer}>
                <Button value={'Timed(60s)'} selected={selected} setSelected={setSelected} setTimed={setTimed} timed={timed} setSecond={setSecond} ref={timedRef}/>
                <Button value={'Passage'} selected={selected} setSelected={setSelected} setTimed={setTimed} timed={timed} setSecond={setSecond}/>
            </div>
        </div>)
}

function StatsBar({selected,setSelected,second,setSecond,timed,setTimed,setClicked}){
    const navigate = useNavigate()
    const {wpm,setWpm} = useContext(homePageContext).wpmState
    const {accuracy,setAccuracy} = useContext(homePageContext).accuracyState
    const timedRef = useRef(timed)
    timedRef.current = timed
    const [minute,setMinute] = useState(0)
    
    const {typed,setTyped} = useContext(homePageContext).typedState
    const typedRef = useRef(typed)
    typedRef.current = typed
    const {started,setStarted} = useContext(homePageContext).startState
    const startedRef = useRef(started);startedRef.current = started
    const secondRef = useRef(second)
    secondRef.current = second
    const {correctChars,setCorrectChars} = useContext(homePageContext).correctState
    const correctRef = useRef(correctChars);correctRef.current = correctChars
    const {wrongChars,setWrongChars} = useContext(homePageContext).wrongState
    const {text,setText} = useContext(homePageContext).textState
    const textRef = useRef(text);textRef.current = text
     const {finished,setFinished} = useContext(homePageContext).finishedState
    const finishedRef = useRef(finished);finishedRef.current = finished;
    const [count,setCount] = useState(0)
    const countRef = useRef(count);countRef.current = count;

    function getWpm(){
        if(typedRef.current !== ''){
            console.log(`Typed: ${typedRef.current}`)
            let words = typedRef.current
            console.log(words)
            let wpmCalc = Math.ceil(words.length / 5)
            // console.log(correctRef)
            // console.log((correctRef.current.length/textRef.current.length)*100)
            // let accuracy = Math.round((correctRef.current.length/textRef.current.length)*100)
            setTyped('')
            return wpmCalc
        }
    }

    useEffect(
        ()=>{
            if(timedRef.current && startedRef.current){
                console.log('timed')
                const interval = setInterval(()=>
                {setFinished(true);console.log('set finished')},60000
            )
                return () => clearInterval(interval) 
            } 
        },[started,timed]
    )

    useEffect(
        ()=>{
        const interval = setInterval(()=>{
            if(startedRef.current){
                timedRef.current ? setMinute(0):null
                let timedSecond = String(Number(secondRef.current)-1).padStart(2,'0')
                let passageSecond = Number(secondRef.current) <= 60 ? String(Number(secondRef.current)+1).padStart(2,'0') :'00'
                let newSecond = timedRef.current ? timedSecond:passageSecond
                Number(secondRef.current) > 60 ? (setMinute(m=>m+1)):null
                timedRef.current === true ? secondRef.current !== '00' ? setSecond(newSecond):null : setSecond(newSecond)
            }},1000)
        return ()=> clearInterval(interval)
        },[])

    useEffect(()=>{
        if(finishedRef.current){
            console.log('finished started')
            let accuracy = Math.round((correctRef.current.length/textRef.current.length)*100)
            setAccuracy(`${accuracy}%`)
            let wpmCalc = getWpm()
            console.log(`Count: ${countRef.current}`)
            wpmCalc <= wpm ? (setWpm(wpmCalc),navigate('/results')):(setWpm(wpmCalc),navigate('/highscore'))
            console.log('set')
            setFinished(false)
        }
    })

    return(
    <div className={styles.statsBar}>
        <div className={styles.statsContainer}>
            <Stats title={'WPM:'} value={started ? wpm:0} color={'white'}/>
            <span>|</span>
            <Stats title={'Accuracy:'} value={started ? accuracy:'100%'} color={started ? 'red':'white'}/>
            <span>|</span> 
            <Stats title={'Time:'} value={started ? `${minute}:${second}`:'0.60'} color={started ? 'yellow':'white'}/> 
        </div>
        <div className={styles.selection}>
            <Difficulty selected={selected} setSelected={setSelected} setSecond={setSecond} timed={timed} setTimed={setTimed} setClicked={setClicked}/>
            <span className={styles.seperator}>|</span>
            <Mode setTimed={setTimed} timed={timed} setSecond={setSecond}/>
        </div>
        
    </div>)
}


function TextArea({newSentence,clicked,setClicked}){
    const {correctChars,setCorrectChars} = useContext(homePageContext).correctState
    const {wrongChars,setWrongChars} = useContext(homePageContext).wrongState
    const {finished,setFinished} = useContext(homePageContext).finishedState
    const initialValues = {'top':'150px',"left":'58px','width':'23px','height':'47px'}
    const [caretPos,setCaretPos] = useState(initialValues)
    function changeColor(e,typed,setTyped){
        if(wiped === true){
            setIndex(0)
             //This checks if the text has changed if it has it assigns the index which keeps count of all characters typed
            //Then sets it to 0

        }
        if (e.key !== 'CapsLock' && e.key !== 'Shift'){
            let currentLetter = text[index].props.children 
            let lastIndex = text.length - 1
            // console.log(text[index])
            console.log(currentLetter)
            let textValue = e.key
            console.log(textValue)
            if (e.key !== 'Backspace'){
                setIndex(index+1)
                console.log(currentLetter)
                let currentSpan = document.getElementById(index)
                let nextSpan = document.getElementById(index+1) 
                const rect = index !== lastIndex ? nextSpan.getBoundingClientRect():currentSpan.getBoundingClientRect()
                setCaretPos({top:rect.top,left:rect.left,width:rect.width,height:rect.height})
                console.log(currentSpan.textContent)
                textValue === currentLetter ? (currentSpan.className = styles.textCorrect,setCorrectChars([...correctChars,currentLetter])): (currentSpan.className = styles.textWrong,setWrongChars([...wrongChars,currentLetter]) )
                //Changes the styling of the span elements based on if they're correct or wrong
                textValue !== 'Enter' ? setTyped(typed+textValue) : null//Keeps record of characters typed 
                index === lastIndex ? setFinished(true):null
                console.log(`typed: ${typed}`)
            }
            else{
                // typed.pop()
                if(index > 0){
                    setIndex(index-1) //if backspace set the inex to the previous index
                    let currentIndex = index - 1
                    let current = document.getElementById(currentIndex)
                    const rect = current.getBoundingClientRect()
                    setCaretPos({top:rect.top,left:rect.left,width:rect.width,height:rect.height})
                    current.className = styles.textWrong
                    let lastIndex = typed.length-1
                    setTyped(typed.replace(typed[lastIndex],''))
                    correctChars.pop()
                    wrongChars.pop()
                    setCorrectChars([...correctChars])
                    setWrongChars([...wrongChars])
                    console.log(`typed: ${typed}`)
                }
            }
        
        }
        
    }

    const [index,setIndex] = useState(0)
    const {wiped,setWiped} = useContext(homePageContext).wipedState
    const {typed,setTyped} = useContext(homePageContext).typedState
    const {started,setStarted} = useContext(homePageContext).startState
    if(wiped === true){
        if(index > 0){
            console.log('in the loop')
            for(let i=0;i<=index;i++){
                document.getElementById(i).className = styles.text
                
            }
            setWiped(false)
        console.log(`typed: ${typed}`)
        setIndex(0)
    }
    }
    let sentence = started ? newSentence : "The archaeological expedition unearthed artifacts that complicated prevailing theories about Bronze Age trade networks. Obsidian from Anatolia, lapis lazuli from Afghanistan, and amber from the Baltic—all discovered in a single Mycenaean tomb—suggested commercial connections far more extensive than previously hypothesized. \"We've underestimated ancient peoples' navigational capabilities and their appetite for luxury goods,\" the lead researcher observed. \"Globalization isn't as modern as we assume.\""
    let text = Array.from(sentence).map((letter,i)=><span key={i} id={i} className={styles.text}>{letter}</span>)

    //Now it works partially but i need only the main letter to change not all if correct or wrong and the rest to retain that
    return(
    <div style={{position:'relative'}}>
        <p>
            {text}
        </p>
        <div className={clicked ? styles.blinker:styles.blinkerVanish} style={
            {
                content:'',
                position:'fixed',
                backgroundColor:'#8080807d',
                width:clicked ? caretPos.width:'23px',
                height: clicked ? caretPos.height:'47px',
                top:clicked ? caretPos.top:'150px' ,
                left:clicked ?caretPos.left:'58px' 
            }
        }></div>
        <textarea name="textarea" className={styles.textarea}onKeyDown={(e)=>changeColor(e,typed,setTyped)} onClick={()=>{setClicked(true);setCaretPos(initialValues)}} id="textarea"></textarea>
    </div>
    )
}


export default function HomePage(){

    const {text,setText} = useContext(homePageContext).textState
    const[selected,setSelected] = useState('')
    const {wiped,setWiped} = useContext(homePageContext).wipedState
    const {started,setStarted} = useContext(homePageContext).startState
    const [second,setSecond] = useState('60')
    const {timed,setTimed} = useContext(homePageContext).timedState
    const [clicked,setClicked] = useState(false)
    return(
        <div>
            <Header />
            <Modal />
            <StatsBar selected={selected} setSelected={setSelected} second={second} setSecond={setSecond} timed={timed} setTimed={setTimed} setClicked={setClicked}/>
            <hr />
            <TextArea newSentence={text} clicked={clicked} setClicked={setClicked}/>
            <div>
                {started ? <hr />:null}
            {started ? <button className={styles.restartBtn}>Restart Test <img src="src\assets\images\icon-restart.svg" alt="" onClick={()=>{setDifficulty(selected,setSelected,setText,setWiped,true,null,setSecond,timed);console.log("clicked")}}/></button>:null}
            </div>
        </div>
    )
}
