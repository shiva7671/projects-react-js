import {Component} from "react";
import "./Header.css"
class Header extends Component{
    render(){
        return(
            <div>
                <div className="topmost-container">
                    <button className="icon-button"><h1 class="icon">SK</h1></button>
                    <div>
                        <a href="https://www.linkedin.com/in/shiva-kumar7671" target="_blank" rel="noreferrer">
                            <img src="https://img.icons8.com/?size=100&id=13930&format=png&color=000000" className="social-image" alt="not found"/>
                        </a>
                        <a href="https://www.instagram.com/shiva_vilasagaram?igsh=czloMTg1a2F2eXo2" target="_blank" rel="noreferrer">
                            <img src="https://img.icons8.com/?size=100&id=BrU2BBoRXiWq&format=png&color=000000" className="social-image" alt="not found"/>
                        </a>
                    </div>
                </div>
            </div>

        )
    }
}

export default Header
