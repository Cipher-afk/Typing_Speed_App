import HomePage from "./HomePage/HomePage"
import Results from "./Results/Results"
// import { TypedProvider } from "./HomePage/HomePage"
import { Route,Routes } from "react-router"
import HighScore from "./HighScore/HighScore"
import { useEffect } from "react"
import { useNavigate } from "react-router"

export default function App(){
  const navigate = useNavigate()
  useEffect(()=>{
      navigate('/')    
        },[])
  return(
    <div>
      {/* <Results/> */}
       <Routes>
          <Route path="/" element={<HomePage />}/>
          <Route path="/results" element={<Results />}/>
          <Route path="/highscore" element={<HighScore />}/>
        </Routes>
    </div>
  )
}