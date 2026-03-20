function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">

        <div className="logo-area">
          <img src="/logo.png" alt="logo" className="logo" />

          <a href="#hero" className="brand">
            Alphasys
          </a>
        </div>

        <ul className="menu">
          <li><a href="#hero">Início</a></li>
         <li><a href="#servicos">Serviços</a></li>
          <li><a href="#solucoes">Soluções</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>

      </div>
    </header>
  )
}

export default Navbar