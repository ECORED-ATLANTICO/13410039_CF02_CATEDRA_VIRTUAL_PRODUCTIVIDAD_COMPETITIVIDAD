<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Posicionamiento
    
    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-8
        p En un mercado cada vez más competitivo, las organizaciones necesitan conocer cómo son percibidas por los consumidores y qué atributos influyen en sus decisiones de compra. Este análisis permite reconocer oportunidades de diferenciación, fortalecer la identidad empresarial y orientar estrategias que favorezcan la preferencia de los clientes frente a otras alternativas comerciales. 
        .bg-img-botones.bg-img-botones--1.p-4.rounded-4.mb-4.mb-lg-0
          p.mb-0 El posicionamiento en el mercado hace referencia al lugar que ocupa una marca, producto o servicio en la percepción de los consumidores, en comparación con las alternativas ofrecidas por sus competidores. Se construye a partir de atributos como la calidad, el precio, la innovación, la experiencia del cliente y los beneficios diferenciadores que ofrece la organización.  
      .col-sm-8.col-lg-4
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/1.png", alt="")
    
    .row.justify-content-center.align-items-center.mb-4
      .col-xl-10
        p.mb-0 Su análisis permite identificar cómo es reconocida la oferta empresarial, evaluar su relación con las necesidades del mercado y desarrollar estrategias que fortalezcan la preferencia, la recordación de marca y la competitividad 

    .row.justify-content-center.z-2
      .col-xl-10.mb-4
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/4.png' alt='')
          .tarjeta.bg-img-primario
            .p-4
              h5 Ejemplo aplicado
              p.mb-0 Después de fortalecer sus atributos diferenciadores, NovaMarket S.A.S. inició un proceso de análisis para determinar si las estrategias implementadas estaban consolidando la posición que la organización esperaba alcanzar dentro de su mercado. Este ejercicio permitió comprender que la ventaja competitiva solo generaba resultados sostenibles cuando era respaldada por un posicionamiento coherente con los objetivos organizacionales y con las necesidades del mercado.

    separador
    #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.1 Importancia estratégica  

    .fullwidth-bg.fullwidth-bg--1
    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/2.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El posicionamiento adquiere importancia porque proporciona un referente para evaluar la efectividad de las estrategias desarrolladas por la organización. Su análisis permite identificar si los elementos diferenciadores fortalecen realmente la posición competitiva de la empresa o si resulta necesario realizar ajustes para responder de manera más efectiva a las condiciones del mercado.
    
    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-1.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/3.svg", alt="")
      .col-lg-11
        p.mb-0 Asimismo, el posicionamiento facilita la integración entre el direccionamiento estratégico, la planeación y las acciones de mercadeo, ya que permite valorar la coherencia entre los objetivos organizacionales y los resultados alcanzados. Esta relación fortalece los procesos de evaluación estratégica y proporciona información útil para orientar decisiones encaminadas al mejoramiento continuo. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Figura 2.
      span Relación entre la ventaja competitiva y las estrategias de mercadeo
    img.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema2/4-mob.png", alt="La figura titulada “Proceso de interpretación de la participación en el mercado”. Presenta un proceso secuencial de cinco etapas conectadas mediante flechas: participación obtenida, análisis del contexto, relación con las estrategias, interpretación de resultados y toma de decisiones. Cada etapa incluye un ícono relacionado con gráficos, análisis del entorno, estrategias, evaluación de resultados y decisiones.")
    img.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema2/4.png", alt="La figura titulada “Proceso de interpretación de la participación en el mercado”. Presenta un proceso secuencial de cinco etapas conectadas mediante flechas: participación obtenida, análisis del contexto, relación con las estrategias, interpretación de resultados y toma de decisiones. Cada etapa incluye un ícono relacionado con gráficos, análisis del entorno, estrategias, evaluación de resultados y decisiones.")

    separador

    #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.2 Propósito del posicionamiento
    
    .fullwidth-bg.fullwidth-bg--1
    .bg-primario.mb-5.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema2/5.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") El propósito del posicionamiento es lograr que una marca, producto o servicio ocupe un lugar distintivo, relevante y favorable en la percepción de los consumidores frente a las alternativas disponibles en el mercado. Para ello, las organizaciones desarrollan estrategias orientadas a comunicar su propuesta de valor, destacar sus atributos diferenciadores y fortalecer su reconocimiento, contribuyendo a la preferencia de los clientes y al cumplimiento de los objetivos de mercadeo. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.svg")
        h3.titulo-con-imagen__texto Principales propósitos

    p.mb-5.z-2 El posicionamiento responde a diferentes propósitos que permiten orientar las decisiones comerciales, fortalecer la relación con los consumidores y mejorar la competitividad empresarial. 

    .row.justify-content-center
      .col-xl-11
        SlyderF(columnas="col-lg-6 col-xl-4").mb-4
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema2/6.png' alt='')
            h5.mb-3.text-center Generar diferenciación
            p.mb-0.text-center Destacar características y beneficios que permitan distinguir la marca, producto o servicio frente a sus competidores. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema2/7.png' alt='')
            h5.mb-3.text-center Fortalecer el reconocimiento
            p.mb-0.text-center Facilitar la identificación y recordación de la marca mediante atributos y mensajes coherentes con su propuesta de valor. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema2/8.png' alt='')
            h5.mb-3.text-center Generar preferencia 
            p.mb-0.text-center Desarrollar una percepción favorable que motive a los consumidores a seleccionar la oferta empresarial frente a otras alternativas. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema2/9.png' alt='')
            h5.mb-3.text-center Comunicar la propuesta de valor
            p.mb-0.text-center Transmitir los beneficios y atributos que hacen relevante la oferta para las necesidades y expectativas del mercado objetivo. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema2/10.png' alt='')
            h5.mb-3.text-center Consolidar la identidad de marca
            p.mb-0.text-center Mantener una imagen coherente que refleje los valores, características y atributos diferenciadores de la organización. 
          .tarjeta.bg-primario-p10.p-4.pt-5
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-125.mb-3(src='@/assets/curso/tema2/11.png' alt='')
            h5.mb-3.text-center Fortalecer la posición competitiva
            p.mb-0.text-center Contribuir a mantener una presencia favorable en el mercado mediante estrategias que generen valor y respondan a las condiciones del entorno. 

    .row.justify-content-center
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema4/16.png", alt="")
            .col-lg-11
              h5 ¿Sabía que...?
              p.mb-0 El posicionamiento no se construye únicamente mediante las estrategias que desarrolla una organización. También depende de la capacidad para mantener coherencia entre los elementos diferenciadores, las decisiones estratégicas y los resultados que se esperan alcanzar en el mercado. 

        p.mb-5 Comprender el propósito del posicionamiento permite reconocer su importancia dentro de la optimización estratégica. Sin embargo, para interpretar adecuadamente este proceso también es necesario analizar qué factores influyen en su construcción y cómo estos se relacionan con la ventaja competitiva y los objetivos de mercadeo. Estos aspectos serán desarrollados en el siguiente apartado del capítulo. 

    .fullwidth-bg.fullwidth-bg--1

    separador
    #t_2_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.3 Relación entre el posicionamiento y la ventaja competitiva 

    img(src="@/assets/curso/tema2/12.png", alt="", data-aos="fade-up")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-4
          p.mb-0 El posicionamiento y la ventaja competitiva constituyen dos elementos que se fortalecen mutuamente dentro del proceso estratégico. Mientras la ventaja competitiva identifica aquellos atributos que diferencian a la organización frente a sus competidores, el posicionamiento permite valorar hasta qué punto esa diferenciación logra consolidarse dentro del mercado. Esta relación evidencia que una organización puede desarrollar capacidades relevantes; sin embargo, si estas no respaldan la posición que espera alcanzar, su aporte estratégico será limitado. Por esta razón, el análisis del posicionamiento requiere interpretar si los atributos diferenciadores realmente contribuyen al cumplimiento de los objetivos organizacionales y fortalecen la competitividad. Esta evaluación permite determinar la pertinencia de las estrategias implementadas y constituye un insumo para orientar procesos de optimización estratégica. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.svg")
        h3.titulo-con-imagen__texto Relación entre el posicionamiento y la ventaja competitiva
    
    .row.justify-content-center.align-items-stretch.mb-5
      .col-9.col-sm-6.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-2.d-flex.align-items-center.h-100(@mouseover="mostrarIndicador = false")
          .indicador--hover(v-if="mostrarIndicador")
          .tarjetas-up__content__image: img(src='@/assets/curso/tema2/13.png')
          .p-4.py-5
            p.mb-0 Permite interpretar si los atributos diferenciadores respaldan la posición deseada y si esa propuesta realmente genera reconocimiento y preferencia en el mercado.
      .col-9.col-sm-6.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-2.d-flex.align-items-center.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema2/14.png')
          .p-4
            p.mb-0 Facilita evaluar la pertinencia de las estrategias implementadas, analizando si las acciones desarrolladas fortalecen la presencia de la organización frente a sus competidores.
      .col-9.col-sm-6.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-2.d-flex.align-items-center.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema2/15.png')
          .p-4.py-5
            p.mb-0 Contribuye al cumplimiento de los objetivos organizacionales, al verificar que la diferenciación y la posición alcanzada apoyen los resultados esperados por la empresa.
      .col-9.col-sm-6.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-2.d-flex.align-items-center.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema2/16.png')
          .p-4.py-5
            p.mb-0 Orienta procesos de optimización estratégica, ya que ofrece información útil para ajustar decisiones, fortalecer capacidades y mejorar la competitividad. 

    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema2/17.png' alt='')
          .tarjeta.bg-img-terciario
            .p-4
              h5 En contexto
              p.mb-0 NovaMarket S.A.S. identificó que sus clientes reconocían positivamente la rapidez en la entrega de los productos, atributo que la organización consideraba parte de su ventaja competitiva. Sin embargo, al revisar su posicionamiento observó que el mercado continuaba asociándola principalmente con precios competitivos y no con el servicio ofrecido. Este análisis llevó a la organización a replantear algunas de sus estrategias de mercadeo para fortalecer la relación entre sus elementos diferenciadores y la posición que esperaba consolidar.

    .row.justify-content-center
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-11
              h5 Clave estratégica
              p.mb-0 El posicionamiento genera valor estratégico cuando refleja de manera coherente la ventaja competitiva y responde a las características del mercado al que la organización dirige sus estrategias. 
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema2/18.png", alt="")

    separador
    #t_2_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.4 Factores que influyen en el posicionamiento 

    .bloque-texto-g.color-acento-botones.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/19.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El posicionamiento es el resultado de la interacción de diferentes factores que intervienen durante el desarrollo de las estrategias de mercadeo. Los factores actúan de manera integrada y determinan la evolución de la posición competitiva alcanzada por la organización. Desde la perspectiva de la optimización estratégica, analizar estos factores permite comprender por qué una estrategia produce determinados resultados y cuáles aspectos requieren fortalecerse para mejorar el desempeño organizacional. Entre los factores más importantes tenemos: 

    .bg-slider.bg-slider--1.rounded-4.mb-5
      .row.justify-content-center.align-items-center
        .col-lg-9
          .p-4
            .tarjeta.tarjeta--blanca.py-4.p-lg-4.p-2
              SlyderA.pb-lg-5.pb-3(tipo="a")
                .row.justify-content-center.align-items-center
                  .col-9.col-lg-9
                    div.my-lg-4.mb-5
                      h5 Calidad del producto o servicio 
                      p.mb-0 Influye en la percepción del consumidor mediante el cumplimiento de requisitos, la funcionalidad y la satisfacción de sus expectativas. 
                      p.mb-5 #[strong Ejemplo]: un café especial que mantiene su sabor, aroma, frescura, genera confianza y preferencia. 
                .row.justify-content-center.align-items-center
                  .col-9.col-lg-9
                    div.my-lg-4.mb-5
                      h5 Precio y valor percibido 
                      p.mb-0 Relaciona el costo de adquisición con los beneficios que el consumidor reconoce, influyendo en la valoración de la oferta empresarial. 
                      p.mb-5 #[strong Ejemplo]: un producto con buena calidad garantía y precio competitivo es percibido como una opción de valor. 
                .row.justify-content-center.align-items-center
                  .col-9.col-lg-9
                    div.my-lg-4.mb-5
                      h5.mb-3 Imagen y reputación de marca 
                      p.mb-0 Refleja las percepciones, experiencias y asociaciones que los consumidores construyen sobre una marca a lo largo del tiempo. 
                      p.mb-5 #[strong Ejemplo]: almacenes Éxito es reconocida por su trayectoria, variedad y confianza en el mercado colombiano. 
                .row.justify-content-center.align-items-center
                  .col-9.col-lg-9
                    div.my-lg-4.mb-5
                      h5 Diferenciación de la oferta 
                      p.mb-0 Destaca atributos, características o beneficios que permiten distinguir los productos o servicios frente a las alternativas de la competencia. 
                      p.mb-5 #[strong Ejemplo]: una bebida de avena con ingredientes naturales se diferencia de las bebidas tradicionales por su propuesta saludable. 
                .row.justify-content-center.align-items-center
                  .col-9.col-lg-9
                    div.my-lg-4.mb-5
                      h5 Experiencia del cliente 
                      p.mb-0 Considera las interacciones durante la compra, el uso y la atención posterior, influyendo en la satisfacción y preferencia del consumidor. 
                      p.mb-5 #[strong Ejemplo]: una atención amable, ágil y son solución oportuna de inconvenientes, genera una experiencia positiva y fideliza al cliente. 
                .row.justify-content-center.align-items-center
                  .col-9.col-lg-9
                    div.my-lg-4.mb-5
                      h5 Comunicación de mercadeo 
                      p.mb-0 Transmite mensajes y atributos de la marca mediante diferentes canales, contribuyendo a su reconocimiento y recordación. 
                      p.mb-5 #[strong Ejemplo]: una campaña en redes sociales que resalta el origen natural del producto aumenta su visibilidad y recordación. 
                .row.justify-content-center.align-items-center
                  .col-9.col-lg-9
                    div.my-lg-4.mb-5
                      h5 Accesibilidad y distribución 
                      p.mb-0 Facilita el acceso a los productos o servicios mediante canales comerciales, disponibilidad y condiciones de compra del mercado. 
                      p.mb-5 #[strong Ejemplo]: ofrecer el producto en tiendas físicas, en línea y con entrega a domicilio facilita la compra y amplía su alcance. 
                .row.justify-content-center.align-items-center
                  .col-9.col-lg-9
                    div.my-lg-4.mb-5
                      h5 Comportamiento de la competencia 
                      p.mb-0 Influye en la percepción comparativa de la oferta empresarial mediante los precios, atributos, estrategias y propuestas de valor de otras organizaciones. 
                      p.mb-5 #[strong Ejemplo]: si un competidor reduce sus precios o lanza nuevos beneficios, la empresa debe ajustarse para mantener su posicionamiento. 
        .col-lg-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/tema2/20.png', alt='')

    .row.justify-content-center
      .col-xl-10
        .bg-img-botones.bg-img-botones--2.p-4.rounded-4.mb-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-62(src="@/assets/curso/tema4/16.png", alt="")
            .col-lg-11
              h5 ¿Sabía que...?
              p.mb-0 El posicionamiento no depende de un único elemento. Se fortalece cuando existe coherencia entre la ventaja competitiva, las estrategias de mercadeo, la respuesta del mercado y los objetivos organizacionales. La ausencia o debilidad de alguno de estos componentes puede limitar la consolidación de la posición que la organización espera alcanzar. 

        p.mb-0 Comprender los factores que influyen en el posicionamiento permite explicar cómo una organización construye y fortalece su presencia competitiva dentro del mercado. No obstante, para optimizar las estrategias implementadas también resulta necesario evaluar si el posicionamiento alcanzado corresponde a los objetivos definidos y cómo esta información orienta la toma de decisiones. Estos aspectos serán desarrollados en la siguiente parte del capítulo. 

    separador
    #t_2_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.5 Análisis del posicionamiento esperado 

    .bg-primario.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-7
          .p-4
            p.mb-0(data-aos="fade-up") El posicionamiento esperado representa la situación que la organización aspira a consolidar dentro de su mercado como resultado de las estrategias implementadas. Su análisis permite comparar los objetivos planteados con los resultados obtenidos, identificando el grado de correspondencia entre ambos y estableciendo si las acciones desarrolladas contribuyen efectivamente al fortalecimiento de la competitividad organizacional.  
        .col-lg
          figure
            img(src='@/assets/curso/tema2/21.png', alt='')

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/22.svg", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Esta comparación constituye un ejercicio estratégico, ya que facilita reconocer fortalezas, identificar desviaciones y comprender qué factores han favorecido o limitado el logro de la posición esperada. En consecuencia, el posicionamiento esperado se convierte en un referente para valorar la efectividad de las decisiones adoptadas y orientar futuros procesos de optimización. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 1.
      span Proceso de evaluación del posicionamiento
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #F4F1FF")
            th Etapa 
            th(colspan="3") Descripción 
        tbody
          tr(style="background-color: #F6F6F6;")
            td #[strong Posición esperada]
            td(colspan="3") Define la posición que la organización espera alcanzar en el mercado mediante sus estrategias implementadas. 
          tr
            td #[strong Resultados obtenidos]
            td(colspan="3") Permite identificar la posición que realmente ha logrado consolidar la organización después de implementar sus estrategias. 
          tr(style="background-color: #F6F6F6;")
            td #[strong Comparación estratégica]
            td(colspan="3") Contrasta la posición esperada con los resultados obtenidos para establecer el nivel de correspondencia entre ambos. 
          tr
            td #[strong Identificación de fortalezas]
            td(colspan="3") Permite reconocer aquellos elementos que han contribuido favorablemente a la posición alcanzada por la organización. 
          tr(style="background-color: #F6F6F6;")
            td #[strong Oportunidades de mejora]
            td(colspan="3") Permite determinar los aspectos que requieren fortalecimiento para acercar los resultados obtenidos a la posición esperada. 

    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/4.png' alt='')
          .tarjeta.bg-img-primario
            .p-4
              h5 Ejemplo aplicado
              p.mb-0 Al finalizar un periodo de evaluación, NovaMarket S.A.S. observó que varias de sus acciones comerciales generaban resultados positivos en ventas; sin embargo, dichas acciones no fortalecían el posicionamiento estratégico que la organización había definido. Este análisis permitió concluir que obtener buenos resultados comerciales no siempre significa avanzar hacia la posición competitiva deseada, por lo que fue necesario replantear algunas estrategias para alinearlas con el direccionamiento organizacional. 
    
    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema2/17.png' alt='')
          .tarjeta.bg-img-terciario
            .p-4
              h5 En contexto
              p.mb-0 Al finalizar el análisis de su posicionamiento, NovaMarket S.A.S. concluyó que algunos resultados comerciales positivos no estaban contribuyendo al propósito estratégico definido por la organización. Esta evaluación permitió reorientar recursos hacia las estrategias que fortalecían la posición competitiva esperada, demostrando que el posicionamiento constituye un insumo para apoyar el direccionamiento organizacional y no únicamente un resultado para describir el comportamiento del mercado. 

    .row.justify-content-center.align-items-center.mb-5
      .col-xl-10
        .bg-audio.rounded-4.px-4.py-4.py-lg-0
          .row.align-items-center.justify-content-center
            .col-8.col-sm-4
              figure
                img.imgw-190.mb-4.mb-sm-0(src="@/assets/curso/common/mic.png", alt="")
            .col-sm-8.col-lg-7
              p Lo invitamos al siguiente pódcast:
              TarjetaAudio.mb-3(
                texto="Posicionamiento como ventaja estratégica"
                tiempo
                :audio="require_src('@/assets/curso/podcast/13410039_CF02_podcast_01.mp3')"
                @audio-hover="mostrarIndicadorTarjetaAudio = false")
 
    .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/23.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Con el estudio de la ventaja competitiva, la participación en el mercado y el posicionamiento, la organización dispone de una visión más amplia de su desempeño estratégico. Sin embargo, para transformar este análisis en decisiones fundamentadas resulta indispensable contar con mecanismos que permitan medir, interpretar y comparar los resultados obtenidos. Esta necesidad conduce al estudio de los indicadores de gestión estratégica de mercadeo, los cuales constituyen el eje del siguiente capítulo y proporcionan las herramientas para evaluar objetivamente el desempeño de las estrategias y sustentar procesos de optimización estratégica.

    .row.justify-content-center.z-2
      .col-xl-10
        .tarjeta-avatar-b
          .tarjeta-avatar-b__img.d-none.d-sm-flex
            img(src='@/assets/curso/tema4/20.png' alt='')
          .tarjeta.bg-img-secundario
            .p-4
              h5 Reflexión del capítulo
              p.mb-0 Actuar con integridad implica fundamentar las decisiones en resultados verificables y aceptar que el mejoramiento continuo comienza cuando la organización analiza su realidad con objetividad, sin sobrevalorar sus logros ni minimizar las oportunidades de fortalecimiento. 


</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
