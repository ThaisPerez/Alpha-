function Services(){

const services = [
{
title:"Sistema Web",
desc:"Aplicações acessadas diretamente pelo navegador."
},

{
title:"Sistema Desktop",
desc:"Software instalado diretamente no computador."
},

{
title:"Sistema Mobile",
desc:"Aplicativos para celulares com acesso rápido."
}
]

return(

<section className="services">

<div className="services-container">

{services.map((item,index)=>(
<div className="service-card" key={index}>

<h3>{item.title}</h3>

<p>{item.desc}</p>

</div>
))}

</div>

</section>

)

}

export default Services