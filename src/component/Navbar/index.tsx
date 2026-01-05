import style from "./Navbar.module.css";
import Logo from "../../assets/icons/axios.ico";


function Navbar() {
    return (
       <div className={style.header}>
            <div className={style.container}>
                <div className={style.textonav}>
                    <img src={Logo} alt="logo-tipoAxios" />
                    <div className={style.container_Palavras}>
                            <a href="/"><h2>Notícia do Portal</h2></a>
                        </div>
                    </div>
                </div>
                
            </div>
    );
}

export default Navbar;