import Header from "../Header/Header";
import styles from './Results.module.css'
import { homePageContext } from "../HomePage/HomePage";
import { useContext } from "react";
import { useNavigate } from "react-router";

export function TestComplete({imgSrc,heading,subheading,className}){
    return(
        <div className={styles.completeContainer}>
            <div className={className !== null ? styles.iconWrapper:null}>
                <img className={styles.complete || className} src={imgSrc} alt="image"/>
            </div>
            <h1>{heading}</h1>
            <p>{subheading}</p>
        </div>
    )
}

function Stats({stat,value,color,error}){
    const style = {
        'color':color,
        'fontWeight': 800,
        'fontSize': '20px'
    }
    const valueStyle = {...style,color:'green',scale:1}
    const errorStyle = {...style,color:'red',scale:1}
    const divStyle = {
        'display':'flex',
        'gap': '7px',
        'margin-bottom':'13px'
    }
    const slashStyle = {
        fontSize: '19px',
        fontWeight: 600,
        color: '#fffefe78'
    }
    const characters = 
    <div style={divStyle}>
        <span style={valueStyle}>{value}</span><span style={slashStyle}>/</span><span style={errorStyle}>{error}</span>
    </div>
        
    return(
        <div className={styles.statContainer}>
            <p>{stat}</p>
            {error===null ? <h3 style={style}>{value}</h3>:characters}
        </div>
    )
}

export function StatsBar(){
    const {accuracy,setAccuracy} = useContext(homePageContext).accuracyState
    const {wpm,setWpm} = useContext(homePageContext).wpmState
    const {correctChars,setCorrectChars} = useContext(homePageContext).correctState
    const {wrongChars,setWrongChars} = useContext(homePageContext).wrongState
    
    return(
        <div className={styles.statsBar}>
            <Stats stat={'WPM'} value={wpm} color={'white'} error={null}/>
            <Stats stat={'Accuracy'} value={`${accuracy}`} color={'red'} error={null}/>
            <Stats stat={'Characters'} value={correctChars.length} color={'green'} error={wrongChars.length}/>
        </div>
    )
}

export function Button({text}){
    const navigate = useNavigate()
    const {correctChars,setCorrectChars} = useContext(homePageContext).correctState
    const {wrongChars,setWrongChars} =  useContext(homePageContext).wrongState
    const {timed,setTimed} = useContext(homePageContext).timedState
    return(
        <button className={styles.restartBtn} onClick={()=>{
                setWrongChars([]);setCorrectChars([]);setTimed(true)
                navigate('/')
                }}>{text}<img src="src\assets\images\icon-restart.svg" alt=""/></button>
    )
}

export default function Results(){
    const heading = 'Test Complete!';const subheading = 'Solid run. Keep pushing to beat your high score';
    const imgSrc= "src/assets/images/icon-completed.svg"
    const text = 'Go Again'; 
    return(
        <div>
            <Header />
            <TestComplete heading={heading} subheading={subheading} imgSrc={imgSrc}/>
            <StatsBar />\
            <Button text={text}/>
        </div>
    )
}