import { Container } from "react-bootstrap"
import { Link } from "react-router-dom"
function Welcome() {
    return (
        <div className="hero">
            <div className="hero-overlay">
                <h1 className="hero-title">EpicMovie</h1>
                <p className="hero-subtitle">
                    Esplora i migliori film e scopri nuove storie imperdibili.
                </p>
                <Link to="/home"><button className="hero-btn">Scopri ora</button></Link>
            </div>
        </div>
    )
}

export default Welcome