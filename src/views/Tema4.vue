<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Tipos de estrategias
    
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-4
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/1.png", alt="" data-aos="zoom-in-down")
      .col-lg-8
        p Las organizaciones desarrollan diferentes estrategias con el propósito de responder a las condiciones del mercado, fortalecer su competitividad y alcanzar los objetivos definidos durante el proceso de planeación. Sin embargo, la selección de una estrategia no constituye un fin en sí mismo; su verdadero valor depende de la capacidad para responder a las necesidades de la organización, generar resultados favorables y adaptarse a las variaciones del entorno. Por esta razón, el análisis estratégico exige valorar permanentemente la pertinencia de las estrategias implementadas y determinar cuándo resulta necesario mantenerlas, fortalecerlas o ajustarlas.
        .bg-img-botones.bg-img-botones--1.p-4.rounded-4.mb-4.mb-lg-0
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img(src="@/assets/curso/tema4/2.svg", alt="")
            .col-lg-11
              p.mb-0 En este capítulo se estudiarán los tipos de estrategias desde una perspectiva estratégica y aplicada, se analizarán los criterios para su selección, la relación que mantienen con la ventaja competitiva, el posicionamiento y los indicadores de gestión, así como el proceso mediante el cual las organizaciones evalúan su pertinencia y realizan ajustes orientados al fortalecimiento de la competitividad y al mejoramiento continuo. 
    
    .bloque-texto-g.bloque-texto-g--inverso.color-terciario.p-3.p-sm-4.p-md-5.mb-5.z-2
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/3.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Los tipos de estrategias representan las diferentes orientaciones que una organización puede adoptar para alcanzar sus objetivos de mercadeo y responder a las condiciones del entorno. Cada estrategia constituye un conjunto de decisiones articuladas que buscan fortalecer la posición de la organización dentro del mercado, aprovechando sus capacidades internas y las oportunidades identificadas durante el proceso de análisis estratégico.

    .fullwidth-bg.fullwidth-bg--1
    p.mb-5.z-2 Desde la perspectiva de la optimización estratégica, las estrategias adquieren valor cuando mantienen coherencia con el direccionamiento organizacional, la ventaja competitiva y los resultados obtenidos mediante los indicadores de gestión, en consecuencia, una estrategia no debe evaluarse únicamente por las acciones que propone, sino por su capacidad para contribuir al cumplimiento de los objetivos organizacionales y fortalecer la competitividad. 

    .row.justify-content-center.z-2
      .col-xl-10.mb-4
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/4.png' alt='')
          .tarjeta.bg-img-primario
            .p-4
              h5 Ejemplo aplicado
              p.mb-0 Después de analizar su ventaja competitiva, su posicionamiento y los resultados reflejados por los indicadores de gestión, NovaMarket S.A.S. concluyó que había llegado el momento de revisar las estrategias implementadas durante el último periodo. La organización comprendió que algunas continuaban generando resultados favorables, mientras que otras requerían fortalecimiento para responder a las nuevas condiciones del mercado y mantener el cumplimiento de sus objetivos estratégicos. 

    separador
    
    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.1 Importancia estratégica

    img(data-aos="fade-up")(src="@/assets/curso/tema4/5.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 Las estrategias constituyen el mecanismo mediante el cual la organización convierte sus objetivos en acciones orientadas al mercado. Su importancia radica en que permiten coordinar esfuerzos, priorizar recursos y orientar las decisiones hacia el fortalecimiento de la competitividad organizacional. Por esta razón, la selección de una estrategia debe responder a un análisis previo de la situación de la organización y de las condiciones del entorno.  
    
    p.mb-5.z-2 Además, las estrategias proporcionan un marco para evaluar el desempeño organizacional, ya que sus resultados pueden analizarse mediante indicadores de gestión y compararse con los objetivos inicialmente establecidos. Este proceso favorece la mejora continua y fortalece la capacidad de adaptación de la organización frente a escenarios cambiantes. 

    .fullwidth-bg.fullwidth-bg--1
    .row.justify-content-center.z-2
      .col-xl-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 4.
          span Relación de las estrategias con el proceso estratégico
        .tabla-a.color-acento-botones.tabla-a--text-left
          table
            thead
              tr(style="background-color: #F4F1FF")
                th Elemento estratégico
                th(colspan="2") Relación con las estrategias 
            tbody
              tr(style="background-color: #F6F6F6")
                td #[strong Objetivos de mercadeo]
                td(colspan="2") Orientan la selección de las estrategias al establecer los resultados que la organización espera alcanzar mediante sus acciones de mercadeo. 
              tr(style="background-color: #F6F6F6")
                td #[strong Ventaja competitiva]
                td(colspan="2") Sustenta los elementos diferenciadores que fortalecen la estrategia y permiten orientar las acciones hacia el desarrollo de capacidades que distinguen a la organización. 
              tr(style="background-color: #F6F6F6")
                td #[strong Posicionamiento]
                td(colspan="2") Permite valorar la coherencia entre la estrategia implementada y la posición que la organización espera consolidar dentro del mercado. 
              tr(style="background-color: #F6F6F6")
                td #[strong Indicadores de gestión]
                td(colspan="2") Facilitan evaluar los resultados obtenidos por la estrategia y proporcionan información para determinar si debe mantenerse, fortalecerse o ajustarse. 

    separador
    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.2 Clasificación general de las estrategias de mercadeo 

    p.mb-5.z-2 Las estrategias pueden clasificarse según su propósito comercial, las características del mercado y los resultados que la organización espera alcanzar. Entre las principales se encuentran: 

    .bg-slider.p-4.rounded-4.mb-5
      SlyderA(tipo="b").p-4.bg-white.rounded-4.py-5
        .row.justify-content-center.align-items-center
          .col-lg-5
            h5 Penetración de mercado 
            p.mb-0 Busca incrementar las ventas y la participación empresarial mediante una mayor comercialización de los productos existentes en los mercados actuales. 
            p.mb-4.mb-lg-0 #[strong Ejemplo]: una empresa de alimentos desarrolla promociones para aumentar las ventas de sus productos en supermercados donde ya tiene presencia. 
          .col-sm-10.col-lg-6
            figure
              img(src="@/assets/curso/tema4/6.png", alt="")
        .row.justify-content-center.align-items-center
          .col-lg-5
            h5 Desarrollo de mercados 
            p.mb-0 Orienta la comercialización de productos existentes hacia nuevas zonas geográficas o segmentos de consumidores para ampliar la cobertura empresarial. 
            p.mb-4.mb-lg-0 #[strong Ejemplo]: una empresa de confecciones de Barranquilla comienza a comercializar sus productos en Bogotá y Medellín. 
          .col-sm-10.col-lg-6
            figure
              img(src="@/assets/curso/tema4/7.png", alt="")
        .row.justify-content-center.align-items-center
          .col-lg-5
            h5 Desarrollo de productos 
            p.mb-0 Promueve la creación o modificación de productos y servicios para responder a nuevas necesidades de los consumidores en mercados actuales. 
            p.mb-4.mb-lg-0 #[strong Ejemplo]: una empresa láctea incorpora una línea de yogures sin azúcar para ampliar su portafolio. 
          .col-sm-10.col-lg-6
            figure
              img(src="@/assets/curso/tema4/8.png", alt="")
        .row.justify-content-center.align-items-center
          .col-lg-5
            h5 Diversificación 
            p.mb-0 Impulsa la incorporación de nuevos productos o servicios dirigidos a mercados diferentes, buscando generar oportunidades de crecimiento empresarial. 
            p.mb-4.mb-lg-0 #[strong Ejemplo]: una empresa dedicada a fabricar muebles para el hogar comienza a producir mobiliario especializado para instituciones educativas. 
          .col-sm-10.col-lg-6
            figure
              img(src="@/assets/curso/tema4/9.png", alt="")
        .row.justify-content-center.align-items-center
          .col-lg-5
            h5 Diferenciación 
            p.mb-0 Destaca atributos, características o beneficios que permiten distinguir la oferta empresarial frente a las alternativas de los competidores. 
            p.mb-4.mb-lg-0 #[strong Ejemplo]: una marca de calzado ofrece diseños personalizados y materiales sostenibles para atraver el mercado. 
          .col-sm-10.col-lg-6
            figure
              img(src="@/assets/curso/tema4/10.png", alt="")
        .row.justify-content-center.align-items-center
          .col-lg-5
            h5 Posicionamiento 
            p.mb-0 Orienta las acciones comerciales hacia la construcción de una percepción favorable de la marca en los consumidores. 
            p.mb-4.mb-lg-0 #[strong Ejemplo]: una marca de café especial comunica su origen, calidad y trazabilidad para ser reconocida como una alternativa de mayor valor. 
          .col-sm-10.col-lg-6
            figure
              img(src="@/assets/curso/tema4/11.png", alt="")
        .row.justify-content-center.align-items-center
          .col-lg-5
            h5 Fidelización de clientes 
            p.mb-0 Desarrolla acciones orientadas a fortalecer las relaciones comerciales, aumentar la satisfacción y favorecer la continuidad de compra.  
            p.mb-4.mb-lg-0 #[strong Ejemplo]: una cadena de restaurantes implementa beneficios exclusivos para clientes frecuentes y realiza seguimiento a sus experiencias. 
          .col-sm-10.col-lg-6
            figure
              img(src="@/assets/curso/tema4/12.png", alt="")
        .row.justify-content-center.align-items-center
          .col-lg-5
            h5 Mercadeo digital 
            p.mb-0 Utiliza canales y herramientas digitales para comunicar la oferta, interactuar con los consumidores, captar clientes y fortalecer las actividades comerciales. 
            p.mb-4.mb-lg-0 #[strong Ejemplo]: una empresa de productos naturales utiliza redes sociales, publicidad digital y su tienda virtual para incrementar las ventas. 
          .col-sm-10.col-lg-6
            figure
              img(src="@/assets/curso/tema4/13.png", alt="")
 
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/14.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p.mb-0 Las organizaciones pueden desarrollar diferentes tipos de estrategias de mercadeo según los objetivos que pretenden alcanzar y las condiciones identificadas durante el análisis estratégico. Esta diversidad responde a la necesidad de adaptar las decisiones organizacionales a las características del mercado, a la disponibilidad de recursos y a las capacidades que respaldan la ventaja competitiva. Más que memorizar una clasificación específica, resulta fundamental comprender que la selección de una estrategia debe sustentarse en un proceso de análisis. La pertinencia de una estrategia dependerá de la relación que mantenga con los objetivos organizacionales, el posicionamiento esperado, los resultados obtenidos y las oportunidades de mejora identificadas durante la evaluación estratégica. 

    .row.justify-content-center
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-4
          h5 Clave estratégica
          p.mb-0 No existe una estrategia que sea adecuada para todas las organizaciones, su pertinencia depende de la coherencia que mantenga con los objetivos, las capacidades organizacionales, las condiciones del mercado y los resultados obtenidos durante el proceso de evaluación estratégica.
        p.mb-0 Comprender qué representan los diferentes tipos de estrategias constituye el punto de partida para la optimización estratégica. Sin embargo, seleccionar una estrategia exige valorar múltiples factores que determinan su pertinencia y su capacidad para contribuir al logro de los objetivos organizacionales. Estos criterios serán analizados en el siguiente apartado del capítulo.

    separador
    #t_4_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.3 Criterios para la selección de estrategias 

    .bg-primario.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema4/15.png', alt='')
        .col-lg
          .p-4
            p.mb-0 La selección de estrategias de mercadeo requiere analizar diferentes criterios que permitan identificar las alternativas más adecuadas para alcanzar los objetivos organizacionales y fortalecer la competitividad empresarial. Este proceso facilita evaluar las condiciones del mercado, las capacidades internas y los recursos disponibles, con el propósito de implementar acciones comerciales viables, coherentes y orientadas a la generación de valor. 
            p.mb-0 La evaluación de estos criterios permite comparar alternativas estratégicas y determinar cuáles responden mejor a las necesidades de la organización, las características de los consumidores y las oportunidades del entorno.  

    .row.justify-content-center
      .col-xl-11
        SlyderF(columnas="col-lg-6 col-xl-4").mb-4
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema4/21.png' alt='')
            h5.mb-3.text-center Objetivos organizacionales 
            p.mb-0.text-center Verificar que las estrategias propuestas contribuyan al cumplimiento de las metas comerciales y al direccionamiento estratégico de la empresa. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema4/22.png' alt='')
            h5.mb-3.text-center Características del mercado 
            p.mb-0.text-center Analizar el tamaño, crecimiento, tendencias y condiciones comerciales para identificar estrategias acordes con el entorno. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema4/23.png' alt='')
            h5.mb-3.text-center Necesidades del consumidor 
            p.mb-0.text-center Identificar las preferencias, expectativas y comportamientos de compra para seleccionar alternativas que generen valor al mercado objetivo. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema4/24.png' alt='')
            h5.mb-3.text-center Recursos y capacidades organizacionales 
            p.mb-0.text-center Evaluar el talento humano, la tecnología, los recursos financieros y las fortalezas de la empresa para implementar la estrategia. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema4/25.png' alt='')
            h5.mb-3.text-center Condiciones de la competencia 
            p.mb-0.text-center Examinar los precios, productos, estrategias y participación de los competidores para identificar oportunidades de diferenciación. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema4/28.png' alt='')
            h5.mb-3.text-center Viabilidad económica 
            p.mb-0.text-center Comparar los costos, inversiones, beneficios esperados y riesgos financieros para determinar la conveniencia de cada estrategia. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema4/26.png' alt='')
            h5.mb-3.text-center Riesgos y condiciones del entorno 
            p.mb-0.text-center Identificar factores económicos, tecnológicos, normativos y comerciales que puedan afectar la implementación y los resultados. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema4/27.png' alt='')
            h5.mb-3.text-center Resultados esperados 
            p.mb-0.text-center Establecer los beneficios que se pretenden alcanzar y los indicadores que permitirán evaluar el desempeño de la estrategia. 

    .row.justify-content-center
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema4/16.png", alt="")
            .col-lg-11
              h5 ¿Sabía que...?
              p.mb-0 La selección de una estrategia no representa el inicio del proceso estratégico, sino la consecuencia del análisis desarrollado previamente. Una decisión estratégica fundamentada integra el conocimiento del mercado, la evaluación del desempeño organizacional y la interpretación de los resultados obtenidos antes de definir el camino que seguirá la organización. 
 
    .row.justify-content-center.z-2
      .col-xl-10.mb-4
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/4.png' alt='')
          .tarjeta.bg-img-primario
            .p-4
              h5 Ejemplo aplicado
              p.mb-0 Al revisar sus estrategias, NovaMarket S.A.S. identificó que algunas acciones generaban resultados comerciales favorables, pero aportaban poco al fortalecimiento de los atributos que la diferenciaban de sus competidores. Esta situación llevó a la organización a priorizar aquellas estrategias que reforzaban su ventaja competitiva y contribuían de manera más consistente al cumplimiento de sus objetivos organizacionales.

    separador
    #t_4_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.4 Relación entre las estrategias y el posicionamiento 

    p.mb-5.z-2 La ventaja competitiva constituye el elemento que sustenta la posición de la organización dentro del mercado y la capacidad para generar resultados comerciales favorables. Su fortalecimiento exige la implementación de estrategias que respondan a las necesidades del mercado, las características del consumidor y las condiciones del entorno. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/17.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-3
          p.mb-0 Las estrategias también deben contribuir a consolidar el posicionamiento que la organización espera alcanzar dentro del mercado, esta relación favorece que las decisiones estratégicas mantengan una orientación clara y que las acciones desarrolladas fortalezcan la posición competitiva definida durante el direccionamiento organizacional. 
        p.mb-0 Cuando existe coherencia entre la estrategia y el posicionamiento, la organización incrementa sus posibilidades de generar resultados consistentes y sostenibles. Evaluar esta relación implica analizar si los resultados obtenidos corresponden a la posición que la organización pretende consolidar. En caso contrario, la información derivada del proceso de evaluación permite identificar oportunidades para fortalecer o ajustar las estrategias implementadas. 

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 4.
          span Criterios para valorar la pertinencia de una estrategia
        img.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema4/19.png", alt="La figura presenta una infografía de tipo comparativo que organiza, de manera visual y secuencial, varios elementos utilizados para analizar la pertinencia de una estrategia dentro de una organización. La información se distribuye en bloques horizontales conectados entre sí, lo que facilita observar la relación entre cada criterio de análisis y el aspecto que permite valorar. La estructura muestra cómo diferentes puntos de evaluación contribuyen a interpretar la conveniencia de una estrategia y respaldan la toma de decisiones. En conjunto, la imagen resume un proceso de valoración estratégica orientado a determinar si las acciones implementadas son coherentes y aportan al desempeño organizacional.")
        img.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema4/18.png", alt="La figura presenta una infografía de tipo comparativo que organiza, de manera visual y secuencial, varios elementos utilizados para analizar la pertinencia de una estrategia dentro de una organización. La información se distribuye en bloques horizontales conectados entre sí, lo que facilita observar la relación entre cada criterio de análisis y el aspecto que permite valorar. La estructura muestra cómo diferentes puntos de evaluación contribuyen a interpretar la conveniencia de una estrategia y respaldan la toma de decisiones. En conjunto, la imagen resume un proceso de valoración estratégica orientado a determinar si las acciones implementadas son coherentes y aportan al desempeño organizacional.")

    .row.justify-content-center.mb-4.mb-lg-5
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema4/16.png", alt="")
            .col-lg-11
              h5 ¿Sabía que...?
              p.mb-0 Una estrategia pertinente no siempre es la que produce el mayor resultado inmediato, sino aquella que fortalece de manera consistente los objetivos organizacionales, la ventaja competitiva y el posicionamiento esperado. 
    
        p.mb-0.z-2 Una vez establecida la relación entre las estrategias, la ventaja competitiva y el posicionamiento, el siguiente paso consiste en evaluar si las acciones implementadas continúan siendo pertinentes a partir de los resultados obtenidos. Este análisis permitirá comprender cómo las organizaciones determinan la necesidad de realizar ajustes y cómo la optimización estratégica se convierte en un proceso permanente de mejoramiento continuo. 

    .row.justify-content-center.z-2
      .col-xl-10.mb-4
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/20.png' alt='')
          .tarjeta.bg-img-secundario
            .p-4
              h5 Reflexión del capítulo
              p.mb-0 La integridad profesional se refleja en la disposición para analizar los resultados con objetividad, asumir las oportunidades de mejora como parte del aprendizaje organizacional y fundamentar las decisiones en evidencias antes que en percepciones o intereses particulares.














</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
