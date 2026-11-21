<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/sintesis.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") El componente formativo Optimizacion estratégica ofrece al aprendiz los fundamentos para analizar y optimizar estrategias de mercadeo mediante la integración de la ventaja competitiva, el posicionamiento, los indicadores de gestión estratégica y los tipos de estrategias. A través del estudio de estos elementos, fortalece la capacidad para interpretar resultados, valorar el desempeño organizacional y comprender la relación entre las decisiones estratégicas y el cumplimiento de los objetivos de mercadeo.

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-2.col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/sinte-1.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p El desarrollo del componente promueve una visión estratégica orientada al mejoramiento continuo, permitiendo evaluar la pertinencia de las estrategias implementadas y sustentar técnicamente su mantenimiento o ajuste. Asimismo, favorece la toma de decisiones fundamentadas en el análisis de información, la interpretación de indicadores y la valoración del contexto organizacional, contribuyendo al fortalecimiento de la competitividad y a la optimización de las estrategias de mercadeo. 

    .row.justify-content-center
      .col-lg-12
        figure
          img.mb-4(src="@/assets/curso/sintesis.svg", alt="La figura presenta un esquema jerárquico que organiza los contenidos del componente formativo: Optimización estratégica. A partir de un tema central, la información se distribuye en cuatro bloques principales, cada uno con contenidos relacionados mediante líneas de conexión. Esta estructura permite visualizar la secuencia temática y comprender cómo los diferentes elementos contribuyen al análisis empresarial, la evaluación de resultados y la toma de decisiones. En conjunto, ofrece una visión general de los conocimientos necesarios para fortalecer la competitividad y el desempeño organizacional. ")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
