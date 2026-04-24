import { TestComplete,Button,StatsBar } from "../Results/Results";
import Header from "../Header/Header";

export default function HighScore(){
    const heading = 'High Score Smashed!';
    const subheading = "You're getting faster. That was incredible typing."
    const imgSrc = 'src/assets/images/icon-new-pb.svg'
    const text = 'Beat This Score'
    return(
        <div>
            <Header />
            <TestComplete heading={heading} subheading={subheading} imgSrc={imgSrc} className={null}/>
            <StatsBar />
            <Button text={text}/>
            <img src="src\assets\images\pattern-confetti.svg" alt="confetti" style={
                {
                    position:'absolute',
                    bottom:0,
                    right:0,
                    width:'100%'
                }
            } />
        </div>
    )
}