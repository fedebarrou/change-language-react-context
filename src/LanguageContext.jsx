//Importo hooks de react que vamos a utilizar
import { createContext, useContext, useState } from "react"

//Defino y creo el contexto
const LanguageContext = createContext()


const MESSAGES = {
  es: { language: "Español", homeTitle: "Inicio", profileTitle: "Perfil", toggleBtn: "Cambiar a Inglés" },
  en: { language: "Ingles", homeTitle: "Home", profileTitle: "Profile", toggleBtn: "Switch to Spanish" },
};


//Armo el proveedor del theme
const LanguangeProvider = ({ children }) => {

  const [language, setLanguage] = useState('es') //--> Este es el estado que almacena que theme asignamos


  //funcion que alterna 
  const toggleLanguage = () => setLanguage(l => (l === 'es' ? 'en' : 'es'));


  const messages = MESSAGES[language];

  return (
    <LanguageContext.Provider value={{ language, messages, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

const useLanguage = () => useContext(LanguageContext)

export { useLanguage, LanguangeProvider }