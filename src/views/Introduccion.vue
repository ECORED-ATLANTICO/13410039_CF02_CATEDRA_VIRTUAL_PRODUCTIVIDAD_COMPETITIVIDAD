<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
  
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    .row.justify-content-center.align-items-center.mb-4
      .col-lg-9
        p La optimización estratégica constituye un proceso orientado a evaluar el desempeño de las estrategias de mercadeo y determinar los ajustes necesarios para fortalecer la competitividad organizacional. En este componente se abordarán la ventaja competitiva, el posicionamiento, los indicadores de gestión estratégica de mercadeo y los tipos de estrategias como elementos fundamentales para analizar resultados y sustentar decisiones en contextos empresariales. 
        .bg-img-botones.p-4.rounded-4.mb-4.mb-lg-0
          p.mb-0 El contenido se desarrollará mediante un enfoque analítico y aplicado, integrando fundamentos conceptuales con situaciones propias del entorno organizacional. 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/introduccion/1.png", alt="")

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-2.col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/introduccion/2.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 A través del análisis de ejemplos, interpretación de indicadores y evaluación de estrategias, el aprendiz fortalecerá su capacidad para valorar el desempeño estratégico, identificar oportunidades de mejora y proponer acciones orientadas al cumplimiento de los objetivos organizacionales y al fortalecimiento de la posición competitiva de la organización. 
    
    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.svg")
        h3.titulo-con-imagen__texto Organización de referencia 


    .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/introduccion/3.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Con el propósito de favorecer la comprensión progresiva de los contenidos desarrollados en este componente, se utilizará como contexto de aplicación una organización ficticia denominada NovaMarket S.A.S., empresa dedicada a la comercialización de productos para el hogar a través de canales físicos y digitales. A lo largo del componente se analizarán diferentes situaciones relacionadas con su ventaja competitiva, posicionamiento, participación en el mercado, indicadores de gestión y estrategias de mercadeo. La información presentada evolucionará conforme avance el desarrollo temático, permitiendo que el aprendiz interprete resultados, relacione conceptos y sustente decisiones estratégicas dentro de un mismo contexto organizacional.

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
