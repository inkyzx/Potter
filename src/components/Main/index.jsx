import harryIll from "../../assets/illustracaoHarry.svg"
import harrylogo from "../../assets/logoHarryPotter.svg"
import "./style.css"

export const Main = () => {
    return (
        <main>
            <img src={harryIll} alt="Ilustração do Harry Potter" />

            <div>
                <img src={harrylogo} alt="Logo do Harry Potter" />
                <h1>Bem-vindos ao consumo de API do Harry Potter!</h1>
                <p>Aqui Você encontra informações sobre os personagens de Harry Potter.</p>

                <div>
                    <button>Veja Agora</button>
                    <button>Saiba Mais</button>
                </div>
            </div>
        </main>
    )
}