import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Cards from "./components/Cards"
import "./App.css"

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Cards />

      <section id="solucoes">
        <h2>Soluções</h2>
      </section>

      <section id="contato">
        <h2>Contato</h2>
      </section>
    </>
  )
}

export default App