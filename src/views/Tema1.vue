<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Ventaja competitiva

    img(src="@/assets/curso/tema1/1.png", alt="", data-aos="fade-up")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-4
          p.mb-0  Las organizaciones participan en mercados cada vez más dinámicos, donde la permanencia y el crecimiento dependen de su capacidad para ofrecer condiciones que las diferencien de sus competidores. En este contexto, la ventaja competitiva constituye un elemento estratégico que permite fortalecer la posición de una organización y orientar sus decisiones hacia la generación de valor para los clientes y el cumplimiento de los objetivos organizacionales. 
    
    .row.justify-content-center.z-2
      .col-lg-5
        .bg-img-botones.bg-img-botones--3.p-4.rounded-4.mb-4.mb-lg-0
          p.mb-0 En este capítulo se analizará la ventaja competitiva como fundamento de la optimización estratégica, abordando sus características, las condiciones que favorecen su generación, su relación con el direccionamiento organizacional y las estrategias de mercadeo, así como los criterios que permiten evaluarla dentro de un contexto competitivo.  
      .col-lg-7
        figure.d-none.d-lg-block
          img.mb-3.imgw-68(src="@/assets/curso/tema1/2.svg", alt="", data-aos="fade-up")
        p.mb-0 Las ventajas competitivas son las capacidades, recursos o características diferenciadoras que permiten a una organización destacarse frente a sus competidores y alcanzar una posición favorable en el mercado. Estas ventajas se desarrollan mediante la generación de valor para los clientes, la optimización de los procesos, la innovación y el aprovechamiento de las fortalezas empresariales, contribuyendo al cumplimiento de los objetivos estratégicos y al fortalecimiento de la competitividad. 
        
    .fullwidth-bg.fullwidth-bg--1
    separador
    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.1 Tipos de ventajas competitivas 

    p.mb-4.z-2 Las ventajas competitivas se clasifican según las estrategias que permiten a las organizaciones diferenciarse, optimizar costos o atender mercados específicos, fortaleciendo su posicionamiento y competitividad empresarial. 

    .row.justify-content-center.cursor-pointer.z-2
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(@mouseover="mostrarIndicador = false")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/3.png", alt="")
          .crd_hover_txt--body
            h4.mb-3 Liderazgo en costos 
            p.mb-0 Desarrollar procesos eficientes que permitan ofrecer productos o servicios a costos inferiores a los de los competidores, manteniendo condiciones adecuadas de calidad. 
            p.mb-0 #[strong Ejemplo:] una empresa de alimentos optimiza sus procesos productivos y reduce costos de fabricación, logrando ofrecer precios competitivos. 
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/4.png", alt="")
          .crd_hover_txt--body
            h4.mb-3 Diferenciación 
            p.mb-0 Incorporar atributos, beneficios o características distintivas que generen mayor valor para los consumidores frente a las alternativas disponibles. 
            p.mb-0 #[strong Ejemplo:] una empresa de calzado desarrolla productos personalizados con diseños exclusivos y materiales sostenibles. 

      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/5.png", alt="")
          .crd_hover_txt--body
            h4.mb-3 Enfoque o segmentación
            p.mb-0 Concentrar los recursos y estrategias empresariales en un segmento específico del mercado, atendiendo sus necesidades particulares de manera especializada.  
            p.mb-0 #[strong Ejemplo:] una empresa de alimentos desarrolla productos adaptados a consumidores con necesidades alimentarias específica.

    separador
    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Elementos de las ventajas competitivas 

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/6.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El fortalecimiento de las ventajas competitivas requiere integrar diferentes elementos que permitan mejorar el desempeño empresarial, generar valor para los clientes y responder a las condiciones del mercado. Su aplicación contribuye a consolidar el posicionamiento y la competitividad de la organización.  Además de las estrategias anteriores, existen diferentes elementos que contribuyen a construir, mantener y mejorar una posición competitiva favorable. 

    .row.justify-content-center.z-2.mb-5
      .col-xl-11
        SlyderF(columnas="col-lg-6 col-xl-4").mb-4
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema1/7.svg' alt='')
            h5.mb-3.text-center Calidad 
            p.mb-0 Ofrecer productos o servicios que respondan a los requisitos establecidos y satisfagan las expectativas de los consumidores. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema1/8.svg' alt='')
            h5.mb-3.text-center Innovación 
            p.mb-0 Incorporar mejoras en productos, servicios, procesos o modelos de negocio para generar nuevas oportunidades de mercado. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema1/9.svg' alt='')
            h5.mb-3.text-center Productividad 
            p.mb-0 Aprovechar eficientemente los recursos disponibles para mejorar los resultados empresariales y optimizar los costos operativos. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema1/10.svg' alt='')
            h5.mb-3.text-center Servicio al cliente 
            p.mb-0 Brindar una atención oportuna, personalizada y confiable que fortalezca la satisfacción y la fidelización de los consumidores. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema1/11.svg' alt='')
            h5.mb-3.text-center Adaptabilidad 
            p.mb-0 Responder oportunamente a los cambios tecnológicos, comerciales y sociales que influyen en el comportamiento del mercado. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema1/12.svg' alt='')
            h5.mb-3.text-center Posicionamiento de marca 
            p.mb-0 Construir una percepción favorable y diferenciada en la mente de los consumidores, fortaleciendo el reconocimiento y la preferencia comercial. 

    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        p.mb-0 Desde una perspectiva estratégica, la ventaja competitiva adquiere significado cuando contribuye al logro de los objetivos organizacionales y puede sostenerse mediante decisiones coherentes con el direccionamiento estratégico. En consecuencia, constituye un referente para evaluar el desempeño de las estrategias de mercadeo y determinar si estas generan resultados que favorecen el crecimiento y la permanencia de la organización. 

    .fullwidth-bg.fullwidth-bg--2
    .row.justify-content-center.z-2
      .col-xl-10.mb-4
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/4.png' alt='')
          .tarjeta.bg-img-primario
            .p-4
              h5 Ejemplo aplicado
              p.mb-0 NovaMarket S.A.S. inició operaciones ofreciendo productos similares a los de otras empresas del sector, con el paso del tiempo identificó que competir únicamente por precio limitaba sus posibilidades de crecimiento. A partir de un análisis estratégico decidió fortalecer aspectos relacionados con el servicio al cliente, la disponibilidad de productos y la integración entre sus canales de venta, este cambio permitió comenzar a construir una ventaja competitiva basada en atributos diferenciadores y no únicamente en condiciones comerciales. 

    separador
    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Importancia estratégica  

    p.mb-4.z-2 La ventaja competitiva constituye uno de los principales referentes para valorar la capacidad de una organización para responder a las condiciones del mercado, su importancia radica en que permite orientar las estrategias de mercadeo hacia elementos que generan diferenciación y fortalecen la relación entre la organización y los segmentos de mercado a los cuales dirige su oferta.  

    .bg-botones.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Cuando una organización identifica claramente aquello que la diferencia de sus competidores dispone de mejores condiciones para priorizar recursos, fortalecer su posicionamiento y orientar la toma de decisiones hacia aquellos aspectos que generan mayor valor para los clientes y respaldan el cumplimiento de los objetivos organizacionales. 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema1/13.png', alt='')

    separador
    #t_1_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.4 Características  

    p.mb-4.z-2 Las ventajas competitivas presentan características que permiten a las organizaciones diferenciarse de sus competidores, generar valor para los clientes y fortalecer su posicionamiento en el mercado. Su identificación facilita evaluar la capacidad de la empresa para mantener resultados favorables y responder a los cambios del entorno empresarial. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-4
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/14.png", alt="" data-aos="zoom-in-down")
      .col-lg-8
        TabsA.color-primario
          .tarjeta.bg-primario-p10.p-4(titulo="Diferenciación")
            p.mb-0 Incorpora atributos o beneficios que distinguen la oferta empresarial frente a las alternativas disponibles en el mercado. 
          .tarjeta.bg-primario-p10.p-4(titulo="Generación de valor")
            p.mb-0 Proporciona beneficios relevantes para los clientes, fortaleciendo su satisfacción, preferencia y disposición de compra. 
          .tarjeta.bg-primario-p10.p-4(titulo="Sostenibilidad")
            p.mb-0 Favorece el mantenimiento de una posición competitiva mediante capacidades y estrategias que pueden adaptarse a las condiciones del mercado. 
          .tarjeta.bg-primario-p10.p-4(titulo="Dificultad de imitación")
            p.mb-0 Se fundamenta en recursos, conocimientos o capacidades que los competidores no pueden reproducir fácilmente. 
          .tarjeta.bg-primario-p10.p-4(titulo="Adaptabilidad")
            p.mb-0 Permite responder a los cambios del entorno, las necesidades de los consumidores y las tendencias del mercado. 
          .tarjeta.bg-primario-p10.p-4(titulo="Rentabilidad")
            p.mb-0 Contribuye a generar resultados económicos favorables mediante la creación de valor, la eficiencia y el aprovechamiento de oportunidades comerciales. 
          .tarjeta.bg-primario-p10.p-4(titulo="Coherencia estratégica")
            p.mb-0 Mantiene correspondencia con los objetivos organizacionales, las capacidades internas y las estrategias de posicionamiento empresarial. 

    .row.justify-content-center
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-11
              h5 Clave estratégica
              p.mb-0 Una ventaja competitiva adquiere valor estratégico cuando representa una diferenciación significativa para el mercado y puede mantenerse mediante las capacidades propias de la organización.
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema2/18.png", alt="")

    separador
    #t_1_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.5 Fuentes de generación

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        .row.justify-content-center.align-items-center.mb-3
          .col-lg-1.d-none.d-lg-block.p-0
            figure
              img(src="@/assets/curso/tema1/15.svg", alt="")
          .col-lg-11
            p.mb-0 Las fuentes de generación de la ventaja competitiva son los recursos, capacidades, conocimientos y condiciones que una organización aprovecha para desarrollar atributos diferenciadores y alcanzar una posición favorable frente a sus competidores. Su identificación permite reconocer oportunidades de mejoramiento, optimizar los procesos empresariales y generar valor para los clientes, contribuyendo al fortalecimiento de la competitividad y al cumplimiento de los objetivos estratégicos. 
        p.mb-4.mb-lg-0 Las organizaciones pueden construir ventajas competitivas a partir de diferentes fuentes internas y externas, cuyo aprovechamiento depende de sus capacidades, las necesidades de los consumidores y las condiciones del mercado. 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/16.png", alt="")
    
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-lg-3.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema1/17.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Recursos organizacionales")
            p Aprovechamiento de los recursos humanos, financieros, tecnológicos y físicos que permiten desarrollar capacidades diferenciadoras.  
            p #[strong Ejemplo]: una empresa de alimentos utiliza maquinaria especializada para mejorar la calidad y eficiencia de su producción. 
          div(titulo="Innovación")
            p Desarrollo o incorporación de mejoras en productos, servicios, procesos y modelos de negocio que generan valor para el mercado. 
            p #[strong Ejemplo]: una empresa de calzado introduce materiales reciclados y diseños personalizados para diferenciar sus productos. 
          div(titulo="Conocimiento y talento humano")
            p Aplicación de habilidades, experiencia y conocimientos especializados que fortalecen el desempeño y la capacidad de respuesta empresarial.  
            p #[strong Ejemplo]: una empresa de tecnología cuenta con profesionales especializados que desarrollan soluciones adaptadas a necesidades de sus clientes. 
          div(titulo="Eficiencia operativa")
            p Optimización de procesos, recursos y actividades para reducir costos, mejorar la productividad y mantener estándares de calidad. 
            p #[strong Ejemplo]: una empresa de confecciones reorganiza su producción para disminuir desperdicios y mejorar los tiempos de entrega. 
          div(titulo="Relaciones con los clientes")
            p Desarrollo de vínculos comerciales mediante la atención personalizada, el conocimiento de sus necesidades y la generación de confianza. 
            p #[strong Ejemplo]: una empresa comercial implementa un sistema de seguimiento posventa que fortalece la fidelización de sus compradores. 
          div(titulo="Alianzas estratégicas")
            p Establecimiento de acuerdos con proveedores, distribuidores u otras organizaciones para complementar capacidades y acceder a nuevas oportunidades. 
            p #[strong Ejemplo]: una empresa de productos agrícolas establece alianzas con operadores logísticos para ampliar su cobertura comercial. 
          div(titulo="Información del mercado")
            p Análisis de las tendencias, preferencias de los consumidores y comportamiento de la competencia para orientar decisiones empresariales. 
            p #[strong Ejemplo]: una cadena de supermercados analiza los hábitos de compra para ajustar su portafolio y responder a nuevas necesidades. 
          div(titulo="Reputación y posicionamiento de marca")
            p Construcción de reconocimiento, credibilidad y preferencia mediante experiencias positivas y una propuesta de valor diferenciada. 
            p #[strong Ejemplo]: una empresa de cosméticos fortalece su posicionamiento mediante productos de calidad, prácticas responsables y atención especializada. 

    .row.justify-content-center.z-2
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema2/17.png' alt='')
          .tarjeta.bg-img-terciario
            .p-4
              h5 En contexto
              p.mb-0 En NovaMarket S.A.S., la dirección identificó que la disponibilidad permanente de productos y la rapidez en la atención generaban una percepción positiva entre sus clientes. Aunque otras organizaciones ofrecían productos similares, estas capacidades comenzaron a convertirse en elementos diferenciadores que respaldaban sus estrategias de mercadeo y fortalecían su posición competitiva. 

    separador
    #t_1_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.6 Relación con las estrategias de mercadeo 

    img(src="@/assets/curso/tema1/18.png", alt="", data-aos="fade-up")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-4
          p.mb-0 Las estrategias de mercadeo constituyen uno de los principales mecanismos mediante los cuales una organización proyecta y fortalece su ventaja competitiva. La relación entre ambos elementos permite que las acciones desarrolladas respondan a las condiciones del mercado, a las necesidades de los segmentos objetivo y a los objetivos establecidos durante la planeación estratégica. En consecuencia, las estrategias dejan de orientarse únicamente a la promoción de productos o servicios y se convierten en instrumentos para fortalecer la competitividad organizacional. 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Figura 1.
      span Relación entre la ventaja competitiva y las estrategias de mercadeo
    img.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema1/19-mob.svg", alt="La figura muestra la ventaja competitiva dentro del proceso estratégico. Presenta un proceso horizontal de cinco etapas conectadas mediante flechas: análisis del mercado, identificación de capacidades organizacionales, determinación de elementos diferenciadores, construcción de ventaja competitiva y fortalecimiento de la competitividad. A la derecha, un texto explica que la ventaja competitiva surge de integrar el conocimiento del mercado con las capacidades de la organización y que resulta de un proceso estratégico orientado a generar diferenciación y valor. La composición utiliza ilustraciones relacionadas con análisis de mercado, capacidades organizacionales, diferenciación, logro y crecimiento, junto con una representación de un equipo empresarial trabajando.")
    img.d-none.d-sm-block.z-2(data-aos="fade-up", src="@/assets/curso/tema1/19.svg", alt="La figura muestra la ventaja competitiva dentro del proceso estratégico. Presenta un proceso horizontal de cinco etapas conectadas mediante flechas: análisis del mercado, identificación de capacidades organizacionales, determinación de elementos diferenciadores, construcción de ventaja competitiva y fortalecimiento de la competitividad. A la derecha, un texto explica que la ventaja competitiva surge de integrar el conocimiento del mercado con las capacidades de la organización y que resulta de un proceso estratégico orientado a generar diferenciación y valor. La composición utiliza ilustraciones relacionadas con análisis de mercado, capacidades organizacionales, diferenciación, logro y crecimiento, junto con una representación de un equipo empresarial trabajando.")

    .fullwidth-bg.fullwidth-bg--2
    separador
    #t_1_7.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.7 Evaluación de la ventaja competitiva 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-8
        p La evaluación de la ventaja competitiva consiste en analizar si los elementos diferenciadores identificados por la organización continúan generando valor y respondiendo a las condiciones del mercado. Este proceso permite valorar la pertinencia de las estrategias implementadas y reconocer oportunidades de fortalecimiento cuando las circunstancias del entorno evolucionan o aparecen nuevas condiciones competitivas. 
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-4.mb-lg-0
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema1/21.svg", alt="")
            .col-lg-11
              p.mb-0 Desde la perspectiva de la optimización estratégica, evaluar la ventaja competitiva implica interpretar resultados y relacionarlos con los objetivos organizacionales. Este análisis constituye un insumo para la toma de decisiones, ya que facilita determinar si las estrategias deben mantenerse, fortalecerse o ajustarse para conservar la capacidad de diferenciación de la organización.  
      .col-sm-8.col-lg-4
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/20.png", alt="")
    
    .row.justify-content-center
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema4/16.png", alt="")
            .col-lg-11
              h5 ¿Sabía que...?
              p.mb-0 La ventaja competitiva no se confirma por la percepción que la organización tiene de sí misma, sino por la capacidad de demostrar que sus elementos diferenciadores generan resultados favorables y mantienen su valor frente a las condiciones cambiantes del mercado. 

    separador
    #t_1_8.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.8 Cuota de participación en el mercado

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/6.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La cuota de participación en el mercado representa la proporción del mercado que una organización alcanza dentro del sector en el que desarrolla sus actividades, dentro de un periodo determinado. Mas que un dato cuantitativo, constituye un referente estratégico que permite valorar el alcance de las acciones implementadas y comprender la posición que ocupa la organización frente a sus competidores.  

    .row.justify-content-center.mb-4.mb-lg-5.z-2
      .col-xl-10
        p.mb-0 Su análisis adquiere relevancia cuando se interpreta en conjunto con la ventaja competitiva, el posicionamiento y los objetivos organizacionales. De esta manera, la cuota de participación deja de ser un indicador aislado y se convierte en un elemento que facilita evaluar la efectividad de las estrategias de mercadeo y orientar decisiones para fortalecer la competitividad. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.svg")
        h3.titulo-con-imagen__texto Importancia de la cuota de participación en el mercado

    p.mb-5 La participación de mercado proporciona información relevante para evaluar el desempeño comercial y orientar las decisiones estratégicas de una organización. Entre sus principales aspectos se encuentran: 

    .row.justify-content-center
      .col-xl-10
        TabsA.color-primario
          .tarjeta.bg-primario-p10.p-4(titulo="Posicionamiento competitivo")
            .row.justify-content-center.align-items-center
              .col-lg-10
                p.mb-0 Permite conocer la participación de la empresa frente a sus competidores dentro de un mercado definido. 
              .col-lg-2.d-none.d-lg-block
                figure
                  img.imgh-61(src='@/assets/curso/tema1/25.svg', alt='')
          .tarjeta.bg-primario-p10.p-4(titulo="Evaluación del desempeño")
            .row.justify-content-center.align-items-center
              .col-lg-10
                p.mb-0 Facilita analizar los resultados comerciales y reconocer variaciones en la participación durante diferentes períodos. 
              .col-lg-2.d-none.d-lg-block
                figure
                  img.imgh-61(src='@/assets/curso/tema1/26.svg', alt='')
          .tarjeta.bg-primario-p10.p-4(titulo="Identificación de oportunidades")
            .row.justify-content-center.align-items-center
              .col-lg-10
                p.mb-0 Ayuda a reconocer segmentos o mercados donde la organización puede ampliar su presencia comercial. 
              .col-lg-2.d-none.d-lg-block
                figure
                  img.imgh-61(src='@/assets/curso/tema1/27.svg', alt='')
          .tarjeta.bg-primario-p10.p-4(titulo="Formulación de estrategias")
            .row.justify-content-center.align-items-center
              .col-lg-10
                p.mb-0 Proporciona información para orientar decisiones relacionadas con precios, productos, distribución y promoción. 
              .col-lg-2.d-none.d-lg-block
                figure
                  img.imgh-61(src='@/assets/curso/tema1/28.svg', alt='')
          .tarjeta.bg-primario-p10.p-4(titulo="Seguimiento de resultados")
            .row.justify-content-center.align-items-center
              .col-lg-10
                p.mb-0 Contribuye a verificar el cumplimiento de los objetivos comerciales y evaluar la efectividad de las estrategias implementadas. 
              .col-lg-2.d-none.d-lg-block
                figure
                  img.imgh-61(src='@/assets/curso/tema1/29.svg', alt='')

    separador
    #t_1_9.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.9 Cálculo de la cuota de participación en el mercado 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        p La cuota de participación se calcula relacionando las ventas de una empresa con las ventas totales del mercado, considerando el mismo producto o categoría, territorio y período de análisis. 
        .bg-img-botones.bg-img-botones--4.p-4.rounded-4.mb-3
          p.mb-0 #[strong Cuota de mercado (%)] = (ventas de la empresa / ventas totales del mercado) / 100 
        p.mb-4.mb-lg-0 Las ventas pueden expresarse en unidades comercializadas o en valor monetario. Es importante utilizar la misma unidad de medida en ambos componentes del cálculo.
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/23.png", alt="")
    
    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.svg")
        h3.titulo-con-imagen__texto Importancia para la organización

    .bg-primario.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema1/24.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La cuota de participación constituye un referente para comprender el comportamiento competitivo de una organización dentro del mercado. Su interpretación permite identificar tendencias, valorar el impacto de las estrategias implementadas y reconocer si las decisiones adoptadas contribuyen al fortalecimiento de la posición organizacional frente a otros participantes del sector.  

    .row.justify-content-center.z-2.mb-4.mb-lg-5
      .col-xl-10
        p.mb-0 Además, este análisis favorece la identificación de oportunidades de mejora ya que permite relacionar los resultados obtenidos con las capacidades internas de la organización, el comportamiento del mercado y las acciones desarrolladas por la competencia. En consecuencia, la participación en el mercado aporta información relevante para sustentar procesos de evaluación y optimización estratégica. 

    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/4.png' alt='')
          .tarjeta.bg-img-primario
            .p-4
              h5 Ejemplo aplicado
              p.mb-0 Durante los dos últimos años, NovaMarket S.A.S. observó un incremento gradual en su participación dentro del mercado regional. Aunque el crecimiento fue moderado, el análisis permitió identificar que dicho resultado coincidía con la implementación de estrategias orientadas a fortalecer su servicio al cliente y la disponibilidad permanente de productos. Este comportamiento llevó a la organización a evaluar qué acciones estaban generando mejores resultados antes de definir nuevas estrategias para el siguiente periodo. 
    
    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema2/17.png' alt='')
          .tarjeta.bg-img-terciario
            .p-4
              h5 En contexto
              p.mb-0 Al analizar su desempeño, NovaMarket S.A.S. identificó que uno de sus competidores mantenía una mayor participación en el mercado. No obstante, al revisar las estrategias implementadas observó que la empresa había fortalecido de manera constante sus elementos diferenciadores y su posicionamiento en un segmento específico. Esta situación permitió comprender que el análisis estratégico debía centrarse en la evolución de los resultados y en la capacidad para consolidar ventajas competitivas, más que en comparar únicamente los niveles de participación alcanzados. 

    .row.justify-content-center.mb-4.mb-lg-5
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-11
              h5 Clave estratégica
              p.mb-0 La cuota de participación en el mercado constituye un referente para interpretar el desempeño estratégico de una organización, siempre que su análisis se relacione con la ventaja competitiva, el posicionamiento y los objetivos organizacionales. 
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema2/18.png", alt="")

    .row.justify-content-center.z-2
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/20.png' alt='')
          .tarjeta.bg-img-secundario
            .p-4
              h5 Reflexión del capítulo
              p.mb-0 Solo una evaluación transparente permite implementar estrategias que fortalezcan de manera sostenible la competitividad de la organización y generen confianza entre quienes participan en sus procesos. 


</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
