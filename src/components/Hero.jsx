import "./Hero.css"
import { FaPlay} from "react-icons/fa";
import {IoInformationCircleOutline} from "react-icons/io5";
import heroImage from "../assets/images/hero.jpg"

function Hero(){
    return(
        <section className="hero" 
        style={{backgroundImage: `url(${heroImage})`}}>
            <div className="overlay">
            <div className="hero-content">

            <h1>STRANGER THINGS</h1>

          <p>
            When a young boy disappears, a small town uncovers
            supernatural mysteries and secret government experiments.
          </p>

          <div className="hero-buttons">

            <button className="play-button">
                <FaPlay className="icon"/>
                Play
            </button>

            <button className="info-button">
                <IoInformationCircleOutline className="icon"/>
                More Info
            </button>

          </div>
            </div>
            </div>


            

        </section>
    )
}

export default Hero;