import Header from "../Header/Header"
import styles from "./HomePage.module.css"
import { useState,createContext,useContext,useRef,useEffect, forwardRef} from "react"

const textContext = createContext()
const buttonContext = createContext()
const wipedContext = createContext()


export function TextProvider({children}){
    const [text,setText] = useState('')
    return(
    <textContext.Provider value={{text,setText}}>
        {children}
    </textContext.Provider>

)
}

export function ButtonProvider({children}){
    const buttonRef = useRef(null)
    return(
        <buttonContext.Provider value={buttonRef}>
            {children}
        </buttonContext.Provider>
        )
}

export function WipedProvider({children}){
    const [wiped,setWiped] = useState(false)
    return(
        <wipedContext.Provider value={{wiped,setWiped}}>
            {children}
        </wipedContext.Provider>
    )
}



//TODO Complete the context provider so you can change the text anytime
function Stats({title,value,color}){
    const style = {
        'color':color,
        'font-weight': '700',
        'font-size':'18px',
    }
    return(
        <div className={styles.stats}>
            <p className={styles.title}>{title}</p>
            <p style={style}>{value}</p>
        </div>
      
    )
}

async function getText(difficulty){
    let response = await fetch('/src/data.json')
    let data = await response.json()
    return data[difficulty]
}

async function setDifficulty(value,setSelected,setText,setWiped){
    setSelected(value)
    let difficultyValues = await getText(value.toLowerCase())
    let difficultyLength = difficultyValues.length - 1
    let randomIndex = Math.floor(Math.random() * difficultyLength)
    let currentText = difficultyValues[randomIndex].text
    setText(currentText)
    document.getElementById('textarea').value = '' //use Ref instead
    setWiped(true)
}


const Button = forwardRef(({value,selected,setSelected,setText,setWiped},ref) => 
    {return <button ref={ref} className={selected === value ? styles.activeBtn:styles.btn} 
    onClick={(e)=>setDifficulty(value,setSelected,setText,setWiped)}>{value}</button>})

// function Button({value,selected,setSelected,setText}){
//     const buttonRef = useContext(buttonContext)
//     const 
//     return(
//         <button ref={buttonRef}>{value}</button>
//     )
// }

function Difficulty(){
    const[selected,setSelected] = useState('')
    const {text,setText} = useContext(textContext)
    const {wiped,setWiped} = useContext(wipedContext)
    const buttonRef = useContext(buttonContext)

    useEffect(()=>{
       buttonRef.current?.click()
    },[])
    setWiped(false)
    return(
            <div className={styles.difficulty}>
                <p>Difficulty:</p>
                <div className={styles.btnContainer}>
                    <Button value={'Easy'} selected={selected} setSelected={setSelected} setText={setText} setWiped={setWiped} ref={buttonRef}/>
                    <Button value={'Medium'} selected={selected} setSelected={setSelected} setText={setText} setWiped={setWiped}/>
                    <Button value={'Hard'} selected={selected} setSelected={setSelected} setText={setText} setWiped={setWiped}/>
                </div>
            </div>)
}

function Mode(){
    const[selected,setSelected] = useState('')
    return(
        <div className={styles.difficulty}>
            <p>Mode:</p>
            <div className={styles.btnContainer}>
                <Button value={'Timed(60s)'} selected={selected} setSelected={setSelected}/>
                <Button value={'Passage'} selected={selected} setSelected={setSelected}/>
            </div>
        </div>)
}

function StatsBar(){
    
    return(
    <div className={styles.statsBar}>
        <div className={styles.statsContainer}>
            <Stats title={'WPM:'} value={40} color={'white'}/>
            <span>|</span>
            <Stats title={'Accuracy:'} value={'94%'} color={'red'}/>
            <span>|</span>
            <Stats title={'Time:'} value={'0:46'} color={'yellow'}/> 
        </div>
        <div className={styles.selection}>
            <Difficulty />
            <span className={styles.seperator}>|</span>
            <Mode />
        </div>
        
    </div>)
}

//TODO when changing difficulty color still remains so change color back to default

function TextArea({newSentence}){
    function changeColor(e){
        if(wiped === true){
            setIndex(0)

        }
        if (e.key !== 'CapsLock'){
            let currentLetter = text[index].props.children
            // console.log(text[index])
            console.log(currentLetter)
            let textValue = e.key
            console.log(textValue)
            if (e.key !== 'Backspace'){
                setIndex(index+1)
                console.log(currentLetter)
                let currentSpan = document.getElementById(index)
                console.log(currentSpan.textContent)
                textValue === currentLetter ? currentSpan.className = styles.textCorrect : currentSpan.className = styles.textWrong
                // let classNames = document.getElementById(index-1).className
                // console.log(classNames)
                // console.log(index)
                // console.log(typed[typed.length - 1])
                // setCurrentClass(classNames)
            }
            else{
                // typed.pop()
                setIndex(index-1)
                let current = document.getElementById(index-1)
                current.className = styles.textWrong
            }
        
        }
        
    }
    // export function SpanProvider(){

    // }


    const [index,setIndex] = useState(0)
    const {wiped,setWiped} = useContext(wipedContext)
    if(wiped === true){
        if(index > 0){
            console.log('in the loop')
            for(let i=0;i<=index;i++){
                document.getElementById(i).className = styles.text
                
            }
            setWiped(false)
        setIndex(0)
    }
    }
    let sentence = newSentence
    let text = Array.from(sentence).map((letter,i)=><span key={i} id={i} className={styles.text}>{letter}</span>)

    //Now it works partially but i need only the main letter to change not all if correct or wrong and the rest to retain that
    return(
    <div style={{position:'relative'}}>
        <p>
            {text}
        </p>
        <textarea name="textarea" className={styles.textarea}onKeyDown={(e)=>changeColor(e)} id="textarea"></textarea>
    </div>
    )
}


export default function HomePage(){
    const {text,setText} = useContext(textContext)
    return(
        <div>
            <Header />
            <StatsBar />
            <hr />
            <TextArea newSentence={text}/>
            <div>
                <hr />
            <button className={styles.restartBtn}>Restart Test <img src="src\assets\images\icon-restart.svg" alt="" /></button>
            </div>
        </div>
    )
}

//TODO: Fix the setSelected not a function error by actually using it without the buuton first
