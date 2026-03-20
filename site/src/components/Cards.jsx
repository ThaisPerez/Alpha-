function Cards() {
  return (
    <section id="servicos" className="services">
      <h2>Serviços</h2>

      <div className="services-container">
        <div className="service-card">
          <h3>Sistema Web</h3>
          <p>Aplicações acessadas pelo navegador.</p>
        </div>

        <div className="service-card">
          <h3>Sistema Desktop</h3>
          <p>Software instalado no computador.</p>
        </div>

        <div className="service-card">
          <h3>Sistema Mobile</h3>
          <p>Apps para celular.</p>
        </div>
      </div>
    </section>
  )
}

export default Cards