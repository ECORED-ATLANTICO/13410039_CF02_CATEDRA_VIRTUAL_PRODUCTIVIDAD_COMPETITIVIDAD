<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Indicadores de gestión estratégica de mercadeo

    .bloque-texto-g.color-acento-botones.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/1.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La optimización estratégica requiere que las decisiones organizacionales se fundamenten en información objetiva sobre el desempeño de las estrategias implementadas, para ello, las organizaciones utilizan indicadores de gestión estratégica de mercadeo, los cuales permiten interpretar resultados, valorar el cumplimiento de los objetivos establecidos y orientar procesos de mejoramiento continuo.  

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-9
        .row.justify-content-center.align-items-center.mb-3
          .col-xl-1.d-none.d-xl-block.p-0
            figure
              img(src="@/assets/curso/tema3/2.svg", alt="")
          .col-xl-11
            p.mb-0 En este capítulo se estudiarán los indicadores de gestión estratégica de mercadeo como herramientas para evaluar el desempeño organizacional. Se analizará su propósito, sus principales características, su relación con los objetivos de mercadeo y su aporte a la interpretación de resultados, el seguimiento de estrategias y la optimización de las decisiones estratégicas. 
        .bg-img-botones.bg-img-botones--1.p-4.rounded-4.mb-4.mb-lg-0
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema3/3.svg", alt="")
            .col-lg-11
              p.mb-0 Los indicadores de gestión estratégica de mercadeo constituyen referentes utilizados por las organizaciones para evaluar el comportamiento de las estrategias implementadas y valorar el nivel de avance hacia los objetivos definidos durante el proceso de planeación. Su principal aporte consiste en proporcionar información que facilite interpretar resultados y respaldar decisiones orientadas al fortalecimiento de la competitividad organizacional. 
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/4.png", alt="" data-aos="zoom-in-down")

    p.mb-5.z-2 Desde esta perspectiva, un indicador no representa únicamente un dato o una cifra. Su utilidad estratégica radica en la capacidad para relacionar los resultados obtenidos con los objetivos organizacionales, permitiendo identificar fortalezas, reconocer oportunidades de mejora y sustentar procesos de optimización de las estrategias de mercadeo. 

    .fullwidth-bg.fullwidth-bg--1
    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.svg")
        h3.titulo-con-imagen__texto Relación entre el posicionamiento y la ventaja competitiva
    
    .row.justify-content-center.align-items-stretch
      .col-9.col-sm-6.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-2.d-flex.align-items-center.h-100(@mouseover="mostrarIndicador = false")
          .indicador--hover(v-if="mostrarIndicador")
          .tarjetas-up__content__image: img(src='@/assets/curso/tema3/5.png')
          .p-4.py-5
            h5.mb-0 Evaluar resultados 
            p.mb-0 Permite conocer el comportamiento de las estrategias implementadas y valorar los resultados alcanzados frente a los objetivos de mercadeo establecidos. 
      .col-9.col-sm-6.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-2.d-flex.align-items-center.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema3/6.png')
          .p-4.py-5
            h5.mb-0 Apoyar la toma de decisiones 
            p.mb-0 Facilita seleccionar acciones fundamentadas en información objetiva sobre el desempeño de las estrategias y las condiciones identificadas durante su evaluación. 
      .col-9.col-sm-6.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-2.d-flex.align-items-center.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema3/7.png')
          .p-4.py-5
            h5.mb-0 Realizar seguimiento estratégico 
            p.mb-0 Favorece el monitoreo del cumplimiento de los objetivos de mercadeo y permite observar la evolución de los resultados durante la implementación de las estrategias. 
      .col-9.col-sm-6.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-2.d-flex.align-items-center.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema3/8.png')
          .p-4.py-5
            h5.mb-0 Identificar oportunidades de mejora 
            p.mb-0 Contribuye al ajuste y fortalecimiento de las estrategias cuando los resultados evidencian aspectos susceptibles de mejoramiento dentro del proceso estratégico. 

    separador
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Importancia en la gestión estratégica  

    img(src="@/assets/curso/tema3/9.png", alt="", data-aos="fade-up")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-4
          p.mb-0 La incorporación de indicadores fortalece la gestión estratégica porque permite evaluar las estrategias de mercadeo de manera sistemática y comparar los resultados obtenidos con los objetivos organizacionales. Este análisis favorece una administración más objetiva de los procesos, al reducir la dependencia de apreciaciones subjetivas y proporcionar criterios para valorar el desempeño organizacional.  

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-1.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema3/10.svg", alt="")
      .col-lg-11
        p.mb-0 Además, los indicadores facilitan el seguimiento continuo de las estrategias, permitiendo detectar oportunamente cambios en el comportamiento del mercado o en los resultados organizacionales. Esta información constituye un insumo para fortalecer la capacidad de respuesta de la organización y orientar procesos de optimización estratégica. 
 
    .row.justify-content-center.z-2
      .col-xl-10.mb-4
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/4.png' alt='')
          .tarjeta.bg-img-primario
            .p-4
              h5 Ejemplo aplicado
              p.mb-0 Al finalizar cada trimestre, NovaMarket S.A.S. analiza diferentes resultados relacionados con sus estrategias de mercadeo. Más allá de conocer si los resultados aumentaron o disminuyeron, la organización utiliza esta información para identificar tendencias, valorar el cumplimiento de sus objetivos y determinar si las estrategias implementadas requieren mantenerse o ajustarse. Este proceso ha permitido que las decisiones estratégicas se fundamenten en evidencias y no únicamente en percepciones sobre el comportamiento del mercado. 

    separador
    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.2 Propósito de los indicadores 
    
    .row.justify-content-center.align-items-center.mb-4
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/11.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p El propósito de los indicadores de gestión estratégica consiste en proporcionar información que permita valorar el desempeño de las estrategias de mercadeo y facilitar la toma de decisiones dentro de la organización. Para cumplir este propósito, los indicadores deben interpretarse de manera integrada con los objetivos organizacionales y con los resultados que la organización espera alcanzar.  
        .row.justify-content-center.align-items-center
          .col-lg-1.d-none.d-lg-block.p-0
            figure
              img.imgw-68(src="@/assets/curso/tema3/12.png", alt="")
          .col-lg-11
            p.mb-0 Su utilización fortalece los procesos de evaluación estratégica porque permite analizar la evolución de los resultados a lo largo del tiempo, identificar variaciones relevantes y establecer prioridades para el mejoramiento continuo. De esta manera, los indicadores se convierten en herramientas que apoyan la optimización estratégica y respaldan el direccionamiento organizacional. 

    .row.justify-content-center
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-4
          h5 Clave estratégica
          p.mb-0 El valor estratégico de un indicador no depende de la cantidad de información que proporciona, sino de la capacidad para convertir esa información en decisiones que fortalezcan el cumplimiento de los objetivos organizacionales. 

    separador
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Características de un indicador de gestión estratégica

    .bg-primario.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Los indicadores de gestión estratégica deben reunir características que permitan interpretar los resultados obtenidos y respaldar la toma de decisiones dentro de la organización. Para cumplir este propósito, deben guardar relación con los objetivos de mercadeo, aportar información útil para el análisis del desempeño y facilitar el seguimiento de las estrategias implementadas. De esta manera, los indicadores se convierten en instrumentos que apoyan la evaluación estratégica y no únicamente en registros de información. Asimismo, un indicador adquiere mayor utilidad cuando puede interpretarse dentro del contexto organizacional. Las siguientes características contribuyen a garantizar su aplicación dentro del proceso de gestión estratégica. 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema3/13.png', alt='')

    .fullwidth-bg.fullwidth-bg--2
    .row.justify-content-center.align-items-center.z-2
      .col-lg-3.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema3/14.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Claridad")
            p.mb-0 Expresa de manera precisa qué se desea medir, facilitando su comprensión e interpretación por parte de los responsables. 
            p.mb-0 #[strong Ejemplo]: Definir el porcentaje de crecimiento de las ventas anuales. 
          div(titulo="Relevancia")
            p.mb-0 Mantiene relación directa con los objetivos estratégicos y proporciona información útil para evaluar el desempeño organizacional.    
            p.mb-0 #[strong Ejemplo]: Medir la participación de mercado para evaluar una estrategia de expansión comercial. 
          div(titulo="Medición")
            p.mb-0 Permite cuantificar o valorar los resultados mediante datos y criterios previamente establecidos. 
            p.mb-0 #[strong Ejemplo]: Calcular el porcentaje de clientes satisfechos a partir de encuestas. 
          div(titulo="Confiabilidad")
            p.mb-0 Utiliza información verificable y procedimientos consistentes que favorecen la precisión de los resultados. 
            p.mb-0 #[strong Ejemplo]: Obtener los datos de ventas directamente del sistema de facturación. 
          div(titulo="Comparabilidad")
            p.mb-0 Facilita contrastar resultados entre diferentes períodos, áreas o referentes, utilizando criterios de medición equivalentes. 
            p.mb-0 #[strong Ejemplo]: Comparar la participación de mercado del año actual con la del anterior. 
          div(titulo="Oportunidad")
            p.mb-0 Proporciona información en el momento adecuado para identificar desviaciones y orientar decisiones estratégicas. 
            p.mb-0 #[strong Ejemplo]: Revisar mensualmente el cumplimiento de las metas comerciales. 
          div(titulo="Viabilidad")
            p.mb-0 Considera la disponibilidad de datos, recursos y herramientas necesarios para realizar su medición. 
            p.mb-0 #[strong Ejemplo]: Utilizar registros comerciales existentes para calcular la tasa de recompra. 
          div(titulo="Sensibilidad al cambio")
            p.mb-0 Permite identificar variaciones relevantes en el desempeño como resultado de las condiciones del entorno o las acciones implementadas. 
            p.mb-0 #[strong Ejemplo]: Detectar cambios en la tasa de conversión después de una campaña digital 

    separador
    #t_3_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.4 Tipos de indicadores de gestión estratégica 

    .bg-img-botones.bg-img-botones--1.p-4.rounded-4.mb-4
      .row.justify-content-center.align-items-center
        .col-lg-1.d-none.d-lg-block
          figure
            img.imgw-50(src="@/assets/curso/tema3/15.svg", alt="")
        .col-lg-11
          p.mb-0 Los indicadores de gestión estratégica se clasifican según el aspecto del desempeño organizacional que permiten medir y evaluar. Su aplicación facilita el seguimiento de los objetivos empresariales, la identificación de desviaciones y la toma de decisiones orientadas a optimizar los recursos, mejorar los resultados y fortalecer la competitividad de la organización. Entre los principales se encuentran: 

    .fullwidth-bg.fullwidth-bg--1
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-8.mb-4.mb-lg-0
        TabsA.color-primario
          .tarjeta.bg-primario-p10.p-4(titulo="Eficacia")
            p.mb-0 Mide el grado de cumplimiento de los objetivos y las metas establecidas, considerando los resultados alcanzados frente a los esperados. 
            p.mb-0 #[strong Ejemplo]: una empresa alcanza 900 de las 1.000 ventas programadas, logrando un cumplimiento del 90 %. 
          .tarjeta.bg-primario-p10.p-4(titulo="Eficiencia")
            p.mb-0 Evalúa la relación entre los resultados obtenidos y los recursos utilizados, permitiendo identificar oportunidades para optimizar los procesos. 
            p.mb-0 #[strong Ejemplo]: una fábrica aumenta su producción utilizando menos horas de trabajo por unidad fabricada. 
          .tarjeta.bg-primario-p10.p-4(titulo="Efectividad")
            p.mb-0 Valora en qué medida las acciones implementadas generan los resultados e impactos esperados en relación con los objetivos organizacionales. 
            p.mb-0 #[strong Ejemplo]: una campaña comercial incrementa las ventas y mejora la captación de clientes en el mercado objetivo. 
          .tarjeta.bg-primario-p10.p-4(titulo="Productividad")
            p.mb-0 Relaciona la cantidad de bienes o servicios producidos con los recursos empleados durante un período determinado. 
            p.mb-0 #[strong Ejemplo]: una empresa de confecciones produce 500 prendas utilizando 100 horas de trabajo, alcanzando cinco prendas por hora. 
          .tarjeta.bg-primario-p10.p-4(titulo="Calidad")
            p.mb-0 Evalúa el cumplimiento de los requisitos establecidos y las condiciones de los productos, servicios o procesos empresariales. 
            p.mb-0 #[strong Ejemplo]: una empresa registra que el 98 % de sus productos cumple los estándares de calidad establecidos. 
          .tarjeta.bg-primario-p10.p-4(titulo="Rentabilidad")
            p.mb-0 Mide la capacidad de la organización para generar beneficios económicos en relación con sus ventas, inversiones o recursos utilizados. 
            p.mb-0 #[strong Ejemplo]: una empresa obtiene un margen de utilidad neta del 15 % sobre sus ventas. 
          .tarjeta.bg-primario-p10.p-4(titulo="Competitividad")
            p.mb-0 Permite evaluar el desempeño de la organización frente a sus competidores, considerando su participación, diferenciación y resultados en el mercado. 
            p.mb-0 #[strong Ejemplo]: una empresa aumenta su participación de mercad del 12 % al 16 % durante un año. 
          .tarjeta.bg-primario-p10.p-4(titulo="Satisfacción del cliente")
            p.mb-0 Valora el nivel de satisfacción de los consumidores respecto a los productos, servicios y experiencias proporcionadas por la organización. 
            p.mb-0 #[strong Ejemplo]: una encuesta determina que el 92 % de los clientes se encuentra satisfecho con el servicio recibido. 
      .col-sm-6.col-lg-4
        figure
          img(src="@/assets/curso/tema3/16.png", alt="" data-aos="zoom-in-down")

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.svg")
        h3.titulo-con-imagen__texto ¿Qué permite evaluar cada tipo de indicador de gestión estratégica? 

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema3/17.svg", alt="")
      .col-lg-11
        p.mb-0 Los indicadores de gestión estratégica permiten analizar diferentes aspectos del desempeño organizacional mediante preguntas que orientan la evaluación de resultados. Su aplicación facilita identificar oportunidades de mejoramiento y tomar decisiones relacionadas con el cumplimiento de los objetivos empresariales. 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 2.
      span Evaluación de los tipos de indicadores
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #F4F1FF")
            th Tipo de indicador
            th(colspan="3") ¿Qué permite evaluar? 
        tbody
          tr(style="background-color: #F6F6F6;")
            td #[strong Eficacia]
            td(colspan="3") ¿Se alcanzaron las metas y los objetivos establecidos por la organización? 
          tr
            td #[strong Eficiencia]
            td(colspan="3") ¿Cómo se utilizaron los recursos disponibles para obtener los resultados esperados? 
          tr(style="background-color: #F6F6F6;")
            td #[strong Efectividad]
            td(colspan="3") ¿Las acciones implementadas generaron los resultados e impactos esperados? 
          tr
            td #[strong Productividad]
            td(colspan="3") ¿Cuántos bienes o servicios se produjeron en relación con los recursos utilizados? 
          tr(style="background-color: #F6F6F6;")
            td #[strong Calidad]
            td(colspan="3") ¿Los productos, servicios y procesos cumplieron los requisitos establecidos? 
          tr
            td #[strong Rentabilidad]
            td(colspan="3") ¿Qué beneficios económicos obtuvo la organización en relación con sus ventas, inversiones o recursos empleados? 
          tr(style="background-color: #F6F6F6;")
            td #[strong Competitividad]
            td(colspan="3") ¿Cómo se desempeña la organización frente a sus competidores en el mercado? 
          tr
            td #[strong Satisfacción del cliente]
            td(colspan="3") ¿Qué tan satisfechos se encuentran los consumidores con los productos, servicios y experiencias recibidas? 

    p.mb-5.z-2 Estas preguntas facilitan la interpretación de los indicadores y permiten relacionar los resultados obtenidos con los objetivos estratégicos, contribuyendo al seguimiento y la optimización del desempeño empresarial. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.svg")
        h3.titulo-con-imagen__texto Relación entre indicadores y objetivos de mercadeo

    .bg-primario.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema3/18.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Los indicadores de gestión adquieren sentido cuando se relacionan con los objetivos de mercadeo establecidos por la organización. Esta relación permite evaluar si las estrategias implementadas contribuyen al logro de los resultados esperados y facilita la identificación de oportunidades de fortalecimiento cuando el desempeño observado no corresponde a las metas planteadas.  

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-1.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema3/19.svg", alt="")
      .col-lg-11
        p.mb-0 Además, la articulación entre indicadores y objetivos favorece la coherencia del proceso estratégico, ya que proporciona criterios para valorar la efectividad de las acciones desarrolladas y orientar la asignación de recursos hacia aquellas iniciativas que generan mayor aporte al cumplimiento del direccionamiento organizacional. 

    .fullwidth-bg.fullwidth-bg--2
    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/20.png' alt='')
          .tarjeta.bg-img-secundario
            .p-4
              h5 Para reflexionar
              p.mb-0 Un mismo indicador puede conducir a decisiones diferentes dependiendo del objetivo de mercadeo con el que se relacione. Por ello, antes de interpretar cualquier resultado, la organización debe preguntarse qué objetivo pretende evaluar y qué información necesita para valorar su cumplimiento. 

    .row.justify-content-center.z-2
      .col-xl-10.mb-4
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/4.png' alt='')
          .tarjeta.bg-img-primario
            .p-4
              h5 Ejemplo aplicado
              p.mb-0 Durante el seguimiento semestral de sus estrategias de mercadeo, NovaMarket S.A.S. observó que algunos indicadores mantenían un comportamiento estable, mientras que otros comenzaban a mostrar variaciones respecto a periodos anteriores. En lugar de interpretar estos resultados de forma independiente, la organización decidió analizarlos conjuntamente para identificar tendencias y establecer si era necesario fortalecer determinadas estrategias antes de finalizar el periodo de evaluación. 

    separador
    #t_3_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.5 Análisis de resultados 

    img(src="@/assets/curso/tema3/20.png", alt="", data-aos="fade-up")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-4
          p.mb-0 El análisis de resultados constituye una de las etapas más importantes dentro de la gestión estratégica de mercadeo, consiste en interpretar la información proporcionada por los indicadores para comprender el comportamiento de las estrategias implementadas y establecer su relación con los objetivos organizacionales. Este proceso permite reconocer tendencias, valorar el desempeño alcanzado e identificar oportunidades de fortalecimiento.  

    p.mb-5 La utilidad del análisis depende de la capacidad para relacionar los resultados entre sí y con las condiciones en las que fueron obtenidos, por esta razón, la interpretación estratégica exige considerar el contexto organizacional, evitando emitir conclusiones basadas exclusivamente en un único resultado o en una variación puntual de los indicadores.

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 3.
      span Aporte del análisis de resultados a la gestión estratégica 
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #F4F1FF")
            th Resultado del análisis
            th(colspan="3") Utilidad para la organización
        tbody
          tr(style="background-color: #F6F6F6;")
            td #[strong Identifica tendencias]
            td(colspan="3") Facilita comprender la evolución de las estrategias a partir del comportamiento de los resultados obtenidos durante diferentes periodos de evaluación. 
          tr
            td #[strong Reconoce fortalezas]
            td(colspan="3") Permite mantener y fortalecer aquellas acciones estratégicas que presentan resultados favorables y contribuyen al cumplimiento de los objetivos organizacionales. 
          tr(style="background-color: #F6F6F6;")
            td #[strong Detecta oportunidades de mejora]
            td(colspan="3") Orienta la revisión de las estrategias implementadas cuando los resultados evidencian aspectos susceptibles de fortalecimiento frente a los objetivos establecidos. 
          tr
            td #[strong Sustenta decisiones]
            td(colspan="3") Proporciona información objetiva para fundamentar decisiones relacionadas con el mantenimiento, fortalecimiento o ajuste de las estrategias de mercadeo. 

    .row.justify-content-center
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-4
          .row.justify-content-center.align-items-center
            .col-lg-11
              h5 ¿Sabía que...?
              p.mb-0 Analizar resultados no significa buscar únicamente aspectos por corregir. También implica reconocer aquellas estrategias que generan resultados favorables, con el propósito de fortalecerlas y aprovechar las capacidades que han contribuido al desempeño organizacional. 
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema3/21.svg", alt="")

        p.mb-4 La interpretación de los indicadores permite comprender el comportamiento de las estrategias implementadas, sin embargo, el verdadero valor de este análisis se alcanza cuando la organización utiliza la información obtenida para fortalecer sus decisiones.  

    .row.justify-content-center.z-2
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema2/17.png' alt='')
          .tarjeta.bg-img-terciario
            .p-4
              h5 En contexto
              p.mb-0 Tras analizar sus indicadores, NovaMarket S.A.S. identificó que una de sus estrategias presentaba resultados aceptables, aunque inferiores a los obtenidos por otras iniciativas implementadas durante el mismo periodo. En lugar de reemplazar la estrategia, la organización decidió estudiar las oportunidades de mejora identificadas, fortaleciendo aquellos aspectos que podían incrementar su aporte al cumplimiento de los objetivos de mercadeo. 

    separador
    #t_3_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.6 Indicadores como soporte para la toma de decisiones 
      
    .bloque-texto-g.color-acento-botones.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/22.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El posicionamiLos indicadores de gestión estratégica constituyen un soporte para la toma de decisiones porque proporcionan información objetiva acerca del comportamiento de las estrategias implementadas. Su análisis permite establecer prioridades, valorar alternativas y seleccionar acciones que respondan de manera más adecuada a las condiciones del mercado y a los objetivos organizacionales.  

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema3/17.svg", alt="")
      .col-lg-11
        p.mb-0 Desde esta perspectiva, los indicadores no sustituyen el criterio estratégico de quienes toman las decisiones, sino que aportan información para respaldar dicho proceso. La calidad de las decisiones depende tanto de la interpretación adecuada de los resultados como de la capacidad para relacionarlos con el contexto organizacional y con las metas que la organización pretende alcanzar. 

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 3.
          span Utilidad de los indicadores en la toma de decisiones
        img.mb-2.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema3/23-mob.svg", alt="La figura presenta un esquema visual que explica cómo la información obtenida a partir del seguimiento organizacional apoya la toma de decisiones. En el centro se ubica la idea principal, alrededor de la cual se disponen varios recuadros conectados mediante flechas, lo que indica una relación directa entre el análisis de resultados y la orientación de las acciones empresariales. Cada bloque incorpora escenas de contextos laborales, personas en actividades de evaluación y elementos gráficos que refuerzan la comprensión del contenido. En conjunto, la imagen muestra que la interpretación de la información permite valorar avances, identificar ajustes y orientar procesos de mejora dentro de la organización.")
        img.mb-2.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema3/23.svg", alt="La figura presenta un esquema visual que explica cómo la información obtenida a partir del seguimiento organizacional apoya la toma de decisiones. En el centro se ubica la idea principal, alrededor de la cual se disponen varios recuadros conectados mediante flechas, lo que indica una relación directa entre el análisis de resultados y la orientación de las acciones empresariales. Cada bloque incorpora escenas de contextos laborales, personas en actividades de evaluación y elementos gráficos que refuerzan la comprensión del contenido. En conjunto, la imagen muestra que la interpretación de la información permite valorar avances, identificar ajustes y orientar procesos de mejora dentro de la organización.")

    .row.justify-content-center.align-items-center.mb-5
      .col-xl-10
        .bg-audio.rounded-4.px-4.py-4.py-lg-0
          .row.align-items-center.justify-content-center
            .col-8.col-sm-4
              figure
                img.imgw-190.mb-4.mb-sm-0(src="@/assets/curso/common/mic.png", alt="")
            .col-sm-8.col-lg-7
              TarjetaAudio.mb-3(
                texto="Indicadores como soporte para la toma de decisiones"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                @audio-hover="mostrarIndicadorTarjetaAudio = false")

    .bg-primario.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Los indicadores de gestión estratégica de mercadeo permiten transformar los resultados obtenidos por una organización en información útil para la toma de decisiones, su interpretación favorece el seguimiento de las estrategias, la identificación de oportunidades de mejora y la evaluación del cumplimiento de los objetivos organizacionales, fortaleciendo la capacidad de respuesta frente a las condiciones cambiantes del mercado. El análisis desarrollado en este capítulo proporciona las bases para comprender el siguiente tema del componente: 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema3/24.png', alt='')

    .row.justify-content-center
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-4
          .row.justify-content-center.align-items-center
            .col-lg-11
              h5 los tipos de estrategias. 
              p.mb-0 A partir de este conocimiento será posible valorar cómo las organizaciones seleccionan, evalúan y ajustan sus estrategias de mercadeo con el propósito de optimizar su desempeño y consolidar ventajas competitivas sostenibles. 
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema3/25.svg", alt="")

    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/20.png' alt='')
          .tarjeta.bg-img-secundario
            .p-4
              h5 Reflexión del capítulo
              p.mb-0 Actuar con integridad implica utilizar los indicadores para comprender la realidad organizacional, evitando manipular la información para justificar decisiones previamente adoptadas.

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
