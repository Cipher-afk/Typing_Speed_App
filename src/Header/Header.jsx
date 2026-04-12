import styles from './Header.module.css'


function Heading(){
    return(
        <img src="src/assets/images/logo-large.svg" alt="heading" srcset="" />
    )
}


export default function Header(){
    return(
        <div className={styles.header}>
            <Heading />
            <div className={styles.personalBest}>
                <img src="src\assets\images\icon-personal-best.svg" alt="trophy"/>
                <div className={styles.paragraphs}>
                    <p className={styles.personal}>Personal best:</p>
                    <p className={styles.wpm}>92 WPM</p>
                </div>
            </div>
        </div>
      
    )
}