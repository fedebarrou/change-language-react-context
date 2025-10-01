import { useLanguage } from "../LanguageContext"
import Header from "../components/Header";


const Perfil = () => {
  const { messages, toggleLanguage } = useLanguage();

  return (


    <main>

      <Header></Header>


      <h1>{messages.profileTitle}</h1>
      <button className="btn" onClick={toggleLanguage}>{messages.toggleBtn}</button>

      <p>Idioma : {messages.language}</p>
    </main>



  )



}


export default Perfil;


