export default {
  global: {
    Name: 'Optimización estratégica',
    Description:
      'Este componente desarrolla los fundamentos para analizar, evaluar y optimizar estrategias de mercadeo mediante el estudio de la ventaja competitiva, el posicionamiento, los indicadores de gestión estratégica y los tipos de estrategias. Su propósito es fortalecer la capacidad para interpretar resultados, sustentar decisiones y proponer ajustes orientados al mejoramiento continuo y al fortalecimiento de la competitividad organizacional.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Ventaja competitiva',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Tipos de ventajas competitivas ',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Elementos de las ventajas competitivas ',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Importancia estratégica ',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Características ',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Fuentes de generación ',
            hash: 't_1_5',
          },
          {
            numero: '1.6',
            titulo: 'Relación con las estrategias de mercadeo ',
            hash: 't_1_6',
          },
          {
            numero: '1.7',
            titulo: 'Evaluación de la ventaja competitiva ',
            hash: 't_1_7',
          },
          {
            numero: '1.8',
            titulo: 'Cuota de participación en el mercado ',
            hash: 't_1_8',
          },
          {
            numero: '1.9',
            titulo: 'Cálculo de la cuota de participación en el mercado ',
            hash: 't_1_9',
          },
        ],
      },

      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Posicionamiento',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Importancia estratégica ',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Propósito del posicionamiento ',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo:
              'Relación entre el posicionamiento y la ventaja competitiva ',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Factores que influyen en el posicionamiento ',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Análisis del posicionamiento esperado ',
            hash: 't_2_5',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Indicadores de gestión estratégica de mercadeo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Importancia en la gestión estratégica ',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Propósito de los indicadores ',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Características de un indicador de gestión estratégica ',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Tipos de indicadores de gestión estratégica ',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Análisis de resultados ',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo: 'Indicadores como soporte para la toma de decisiones ',
            hash: 't_3_6',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Tipos de estrategias',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Importancia estratégica ',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Clasificación general de las estrategias de mercadeo ',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Criterios para la selección de estrategias ',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Relación entre las estrategias y el posicionamiento ',
            hash: 't_4_4',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Competitividad',
      significado:
        'Capacidad de una organización para fortalecer su posición en el mercado mediante estrategias orientadas al logro de objetivos.',
    },
    {
      termino: 'Cuota de participación',
      significado:
        'Proporción del mercado alcanzada por una organización respecto al total de su sector de actividad.',
    },
    {
      termino: 'Indicador de gestión',
      significado:
        'Referente utilizado para evaluar resultados y apoyar la toma de decisiones estratégicas de mercadeo.',
    },
    {
      termino: 'Mercado',
      significado:
        'Entorno donde interactúan organizaciones y clientes mediante procesos de intercambio de bienes o servicios.',
    },
    {
      termino: 'Objetivos de mercadeo',
      significado:
        'Resultados que orientan la formulación, ejecución y evaluación de las estrategias de mercadeo.',
    },
    {
      termino: 'Optimización estratégica',
      significado:
        'Proceso de fortalecimiento de las estrategias mediante el análisis de resultados y la identificación de oportunidades de mejora.',
    },
    {
      termino: 'Posicionamiento',
      significado:
        'Lugar que una organización busca consolidar en el mercado mediante estrategias coherentes con sus objetivos.',
    },
    {
      termino: 'Tipos de estrategias',
      significado:
        'Orientaciones estratégicas adoptadas para responder a objetivos organizacionales y condiciones del mercado.',
    },
    {
      termino: 'Ventaja competitiva',
      significado:
        'Elemento diferenciador que fortalece la competitividad y favorece el cumplimiento de los objetivos organizacionales.',
    },
    {
      termino: 'Ventaja estratégica',
      significado:
        'Condición que permite orientar decisiones para fortalecer el desempeño organizacional y responder al entorno competitivo.',
    },
  ],
  referencias: [
    {
      referencia:
        'Arnoletto, E. J. (2007). Administración de la producción como ventaja competitiva. Eumed.net.',
      link: 'https://www.eumed.net/libros-gratis/2007b/299/299.pdf',
    },
    {
      referencia:
        'Guerrero Guerrero, A. P. (2018). Planeación estratégica: Una manera de generar mayor competitividad en una microempresa. INVESTICGA: Revista de Investigación en Gestión Administrativa y Ciencias de la Información, 2.',
      link: 'https://doi.org/10.23850/25907662.1838',
    },
    {
      referencia:
        'Gudziol Vidal, J. A. (1999). Mercadeo, competitividad y sostenibilidad. Estudios Gerenciales, 15(73), 61–74. Redalyc.',
      link: 'https://www.redalyc.org/pdf/212/21207306.pdf',
    },
    {
      referencia:
        'Pastrana, A. T., & Herrera Hernández, L. F. (2023). Análisis de las estrategias de posicionamiento de mercados de los productos y servicios SENA empresa. Revista CienciometriK, 1(1).',
      link: 'https://repositorio.sena.edu.co/bitstream/handle/11404/8148/Revista_CienciometriK_Vol_1_No_1_p_20.pdf?sequence=1&isAllowed=y',
    },
    {
      referencia:
        'Servicio Nacional de Aprendizaje (SENA). (1996). Estrategia de <em>marketing</em>. Repositorio Institucional SENA.',
      link: 'https://repositorio.sena.edu.co/handle/11404/1043',
    },
    {
      referencia:
        'Servicio Nacional de Aprendizaje (SENA). (2007). Plan de mercadeo / estrategias de comercialización. Repositorio Institucional SENA.',
      link: 'https://repositorio.sena.edu.co/bitstream/handle/11404/1576/sere5.pdf?sequence=12&isAllowed=y',
    },
    {
      referencia:
        'Servicio Nacional de Aprendizaje (SENA). (s. f.). Planeación estratégica. Repositorio Institucional SENA.',
      link: 'https://repositorio.sena.edu.co/handle/11404/5993',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel de Jesús Paredes Maestre ',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Diseñador de contenidos',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Fabio Fonseca Arguelles',
          cargo: 'Desarrollador <i>full stack</i>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Rafael Acosta Bedoya',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nelson Iván Vera Briceño',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luis',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
