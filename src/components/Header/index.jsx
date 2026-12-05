import logoGithub from "../../assets/logoGithub.svg"
import "./style.css"

export const Header = () => {
    return (
        <header>
            <span>Yuri B. Souza</span>
            <img src={logoGithub} alt="GitHub Logo" />
        </header>
    )
}