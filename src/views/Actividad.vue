<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Microcontroladores y sensores',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> evaluar la comprensión y el uso adecuado de las herramientas básicas en la ventana <em>Board</em> del <em>software</em> EAGLE.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto: '¿Qué permite fortalecer una ventaja competitiva sostenible?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El análisis permanente de los resultados organizacionales.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El incremento ocasional de las ventas obtenidas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La modificación frecuente del mercado objetivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La reducción temporal de los recursos disponibles.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto: '¿Qué representa la cuota de participación en el mercado?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El valor financiero de una organización.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La proporción del mercado alcanzada por la organización.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'El número de procesos desarrollados internamente.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La cantidad de estrategias implementadas anualmente.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            '¿Con qué debe guardar coherencia el posicionamiento organizacional?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Con el volumen total de ventas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Con el comportamiento histórico del sector.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Con los objetivos y la ventaja competitiva.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Con el número de competidores existentes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto: '¿Cuál es el propósito principal de un indicador estratégico?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Elaborar nuevas estrategias comerciales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Diseñar campañas de comunicación digital.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Incrementar automáticamente la competitividad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Evaluar resultados para apoyar decisiones estratégicas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Qué favorece la interpretación de los indicadores de gestión?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Comprender el desempeño de las estrategias implementadas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Sustituir el direccionamiento organizacional existente.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Eliminar la necesidad de analizar resultados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Definir automáticamente nuevas metas comerciales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto: '¿Qué relación deben mantener los indicadores de gestión?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Con los objetivos de mercadeo establecidos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Con los objetivos organizacionales definidos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Con los recursos tecnológicos disponibles.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Con los procesos administrativos internos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            '¿Qué permite identificar el análisis de resultados estratégicos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Nuevos segmentos del mercado objetivo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Únicamente fortalezas organizacionales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Oportunidades de mejora para las estrategias.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Cambios en la estructura organizacional.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Qué aspecto fortalece directamente el posicionamiento organizacional?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La ventaja competitiva desarrollada.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El incremento del número de proveedores.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La reducción de costos administrativos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La coherencia entre estrategia y diferenciación.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto: '¿Qué favorece la optimización estratégica organizacional?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El análisis permanente de los resultados obtenidos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La modificación constante de los objetivos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El aumento del número de competidores.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La sustitución de todos los indicadores.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto: '¿Qué debe respaldar la selección de una estrategia?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El comportamiento histórico del sector.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El análisis estratégico de la organización.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La interpretación de la información disponible.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La variación permanente del mercado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto: '¿Qué permite evaluar un indicador de gestión estratégica?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El desempeño de las estrategias implementadas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El comportamiento de los proveedores externos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La distribución física de la organización.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La estructura del organigrama institucional.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto:
            '¿Qué debe considerarse al interpretar un indicador estratégico?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El contexto donde se obtuvieron los resultados.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La cantidad de áreas de la organización.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El número de colaboradores disponibles.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La antigüedad de la empresa evaluada.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto: '¿Qué propósito cumple el ajuste de una estrategia?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Sustituir todos los objetivos organizacionales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Fortalecer el desempeño estratégico organizacional.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Incrementar automáticamente la participación del mercado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Optimizar las estrategias según los resultados obtenidos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto: '¿Qué orienta la selección de una estrategia de mercadeo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Las preferencias personales del directivo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Los objetivos y el análisis estratégico.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'La cantidad de procesos administrativos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El número de productos disponibles.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto: '¿Qué fortalece una decisión estratégica fundamentada?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La intuición del equipo directivo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El incremento permanente de recursos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El análisis objetivo de la información.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La modificación continua de estrategias.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto: '¿Qué fortalece la competitividad de una organización?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La aplicación coherente de estrategias de mercadeo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'El incremento permanente de la estructura organizacional.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La modificación constante de los procesos internos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La ampliación continua del portafolio de productos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            '¿Qué permite identificar una oportunidad de mejora estratégica?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La estructura jerárquica de la organización.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La interpretación de los resultados obtenidos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'El número de competidores del mercado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La antigüedad de las estrategias implementadas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            '¿Cuál es la finalidad del análisis estratégico de resultados?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Sustituir el direccionamiento organizacional vigente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Incrementar automáticamente la participación del mercado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Fundamentar decisiones para optimizar las estrategias.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Establecer nuevos procesos administrativos internos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto: '¿Qué integra la optimización estratégica organizacional?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Planeación, ejecución y evaluación de estrategias.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Diagnóstico, posicionamiento y seguimiento estratégico.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Objetivos, indicadores y estructura organizacional.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Análisis, evaluación y ajuste de estrategias.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto: '¿Qué respalda una optimización estratégica efectiva?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El análisis objetivo de la información disponible.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La sustitución periódica de todas las estrategias.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El incremento constante de los recursos financieros.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La ampliación permanente de la cobertura comercial.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
    parrafo: {
      tema: 'Comprendiendo el diseño de presupuestos y estrategias de ahorro',
      titulo: 'Completar frases',
      introduccion:
        '<b> Objetivo:</b> identificar conceptos clave relacionados con el presupuesto personal, la cultura del ahorro y la planificación financiera.',
      instruccion:
        'Complete correctamente los enunciados con la palabra que falta según los contenidos estudiados en el componente formativo.',
      imagen: '@/assets/actividad/imagen1.png',
      barajarPreguntas: true,
      textos: [
        {
          id: 1,
          texto:
            'El [respuesta] personal es una herramienta que permite proyectar ingresos y egresos para mantener la estabilidad económica.',
          respuesta: 'presupuesto',
        },
        {
          id: 2,
          texto:
            'La constancia en el cumplimiento del presupuesto refleja un alto nivel de [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 3,
          texto:
            'Ahorrar no es lo que sobra, sino lo que se [respuesta] guardar antes de gastar.',
          respuesta: 'planifica',
        },
        {
          id: 4,
          texto:
            'Un gasto innecesario que puede eliminarse sin afectar la calidad de vida básica se denomina gasto [respuesta].',
          respuesta: 'discrecional',
        },
        {
          id: 5,
          texto:
            'La cultura del ahorro promueve el uso responsable de los [respuesta] disponibles.',
          respuesta: 'recursos',
        },
        {
          id: 6,
          texto:
            'El estado de [respuesta] personales permite analizar la relación entre ingresos y egresos en un periodo determinado.',
          respuesta: 'resultados',
        },
        {
          id: 7,
          texto:
            'Cuando los ingresos son mayores que los egresos se generan una [respuesta] que puede destinarse al ahorro.',
          respuesta: 'utilidad',
        },
        {
          id: 8,
          texto:
            'Uno de los beneficios de ejecutar un presupuesto es la reducción del [respuesta] financiero.',
          respuesta: 'estrés',
        },
        {
          id: 9,
          texto:
            'Evitar gastos impulsivos y mantener límites presupuestales refleja [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 10,
          texto:
            'Contar con un fondo de [respuesta] permite enfrentar gastos inesperados sin afectar el presupuesto.',
          respuesta: 'emergencia',
        },
      ],
    },
  }),
}
</script>
