import React from 'react'
import HeroBg from "../assets/images/WatchHero.png"
import logo from "../assets/images/plex-logo.svg"
import { LandStyle } from './StyleLand'
import { Link, useNavigate } from 'react-router-dom'
const Landing = () => {
    const nav = useNavigate()
  return (
    <LandStyle>
        <header>
            <nav>
            <div className="input_side">
                <div className="logo">
                <img src={logo} alt="plex-logo" />
                </div>
                <div className="input_field">
                    <input type="text" placeholder='find movies & tv' />
                </div>
            </div>
            <div className="right_side">
                <ul>
                    <li>free movies & tv</li>
                    <li>live tv</li>
                    <li>features</li>
                    <li>download</li>
                </ul>
                <div className="line"></div>
                <button className='login' onClick={()=> nav("Login")}>sign in</button>
                <button className='login sign' onClick={()=> nav("SignUp")}>sign up free</button>
            </div>
            </nav>           
        </header>
        <article>
            <aside className="heading_text">
                <div className="heading">
                    <h1>
                    Free Movies to Watch, <br /> Anytime Anywhere.
                </h1>
                </div>
                <div className="text">
                    <p>
                    The search is over! Let Plex help you find the perfect <br /> movie to watch tonight for free.
                </p>
                </div>
                <div className="call_to_action">
                    <button className="watch">watch free</button>
                </div>
            </aside>
        </article>
    </LandStyle>
  )
}

export default Landing
