/**
 * SCRIPE CRM Product & Architecture Documentation Locales — ES
 * Traducciones al español para el sistema SCRIPE CRM.
 */
export const es = {
  modules: {
    crm: {
      overview: {
        title: "CRM Comercial y Motor de Ingresos",
        description:
          "Plataforma multiinquilino de operaciones comerciales que unifica Cuentas 360, Contexto de Contactos, Calificación de Clientes Potenciales, Progresión de Oportunidades con Kanban, Estudio de Flujo 2D, Gobernanza Multi-Moneda y Cronología de Actividades.",
        intro:
          "El módulo SCRIPE CRM es el motor comercial central diseñado para entidades deportivas, operadores de recintos y clubes profesionales. Orquesta el ciclo de ingresos completo, desde la captación multicanal y deduplicación hasta la progresión dinámica en 1..N etapas, Kanban accesible, modelado de flujo 2D, valoración multidivisa y registro de actividades inmutable.",
        archTitle: "Fundamentos de Arquitectura y Límites del Sistema",
        archIntro:
          "Construido bajo Clean Architecture .NET 10, AstraFlow CQRS y React + Vite MVVM con aislamiento multibase de datos (PostgreSQL 18, SQL Server, Oracle). Cumpliendo la invariante D5/B, no existen claves foráneas físicas entre módulos; las dependencias utilizan GUIDs lógicos con PartyKernel, Identity y WorkManagement.",
        featureAccounts: "Cuentas Comerciales 360",
        featureAccountsDesc:
          "Perfiles integrales vinculados a organizaciones de PartyKernel con valor agregado del pipeline y jerarquías de contactos.",
        featureContacts: "Contexto de Contactos y Partes Interesadas",
        featureContactsDesc:
          "Contactos basados en roles vinculados a personas de PartyKernel con indicadores de contacto principal y autoridad de decisión.",
        featureLeads: "Captación y Doble Conversión de Clientes Potenciales",
        featureLeadsDesc:
          "Entrada multicanal con enlace ABM, límites diarios y dos rutas de conversión con bloqueo contra retrocesos.",
        featureOpportunities: "Ciclo de Vida de Oportunidades Comerciales",
        featureOpportunitiesDesc:
          "Ciclo riguroso conforme a invariantes PD-1 a PD-5, transiciones dirigidas y motor FX multidivisa de triple valor.",
        featureKanban: "Tablero Kanban Interactivo y Accesible",
        featureKanbanDesc:
          "Tablero ágil con navegación por teclado WCAG 2.1 AA, sumas multidivisa en cabeceras y reversión optimista.",
        featurePipeline: "Administración del Pipeline Predeterminado",
        featurePipelineDesc:
          "Gobernanza de ventas para etapas dinámicas 1..N, probabilidades de éxito y puertas de salida con validadores.",
        featureWorkflowStudio: "Estudio de Flujo de Trabajo 2D Soberano",
        featureWorkflowStudioDesc:
          "Editor gráfico 2D interactivo con nodos de 8 puertos, aristas SVG ortogonales, puertas de validación y columnas desacopladas.",
        featureSettings: "Gobernanza de Ajustes de Dos Niveles y Motor FX",
        featureSettingsDesc:
          "Reglas organizativas para el inquilino combinadas con preferencias del vendedor, tipos de cambio en tiempo real y valoración base.",
        featureActivities: "Mesa de Ejecución Comercial y Cronología",
        featureActivitiesDesc:
          "Registro cronológico inmutable de interacciones con delegación fluida de tareas hacia WorkManagement.",
        modelTitle: "Raíces de Agregado del Dominio y Modelos",
        modelIntro:
          "El modelo de dominio aplica reglas estrictas, marcas de tiempo UTC y tokens de concurrencia RowVersion en Base64.",
        securityTitle: "Seguridad en 5 Capas, Enmascaramiento FLS y PBAC",
        securityIntro:
          "Regulado por 32 permisos PBAC, seguridad de fila D4/B y enmascaramiento FLS en servidor para cifras financieras.",
        apiTitle: "Catálogo de Controladores API REST de CRM",
        apiIntro:
          "Controladores ASP.NET Core que devuelven respuestas uniformes Result<T> conforme a RFC-7807.",
        providersSeedersTitle: "Proveedores de Módulo, Sembradores y Espacios de Trabajo",
        providersSeedersIntro:
          "Integración con la plataforma SCRIPE mediante proveedores y sembradores para aislamiento comercial y cuotas.",
        endpointsNote:
          "Los puntos finales mutables exigen tokens Bearer JWT válidos y tokens de concurrencia RowVersion.",
      },
      accounts: {
        title: "Cuentas Comerciales 360",
        description:
          "Visión unificada 360 del cliente, enlace de organizaciones en PartyKernel y métricas financieras.",
        intro:
          "Las cuentas representan entidades jurídicas, patrocinadores y clubes socios sin duplicación de metadatos.",
        conceptTitle: "Integración con PartyKernel y Arquitectura Universal de Partes",
        conceptIntro:
          "PartyKernel actúa como sistema de registro para identidades, mientras que CRM gestiona la capa de relación comercial.",
        modelTitle: "Entidad CrmAccountPartyRef y Proyecciones 360",
        modelIntro:
          "Combina referencias lógicas de partes con metadatos comerciales, valor de vida del cliente y propiedad de registros.",
        securityTitle: "Seguridad D4/B y Enmascaramiento Financiero FLS",
        securityIntro:
          "Los comerciales solo ven cuentas asignadas; las cifras se enmascaran si no se tienen permisos financieros.",
        apiTitle: "Puntos Finales REST de Cuentas y Contratos",
        apiIntro:
          "Permite búsqueda paginada, detalles 360, creación de cuentas comerciales y gestión de propietarios.",
      },
      contacts: {
        title: "Contexto de Contactos y Partes Interesadas",
        description:
          "Gestión de partes interesadas vinculando personas de PartyKernel a cuentas comerciales.",
        intro:
          "Permite a los equipos de ventas mapear directivos y personas clave con roles comerciales en las cuentas.",
        conceptTitle: "Referencias Canónicas de Personas y Comunicación",
        conceptIntro:
          "La identidad personal permanece única en PartyKernel mientras que su rol comercial es propio del inquilino.",
        modelTitle: "Entidad CrmContactPartyRef y Reglas de Asociación",
        modelIntro:
          "Exige un único contacto principal por cuenta y valida la existencia de la persona en PartyKernel.",
        apiTitle: "Puntos Finales REST de Contactos y Consultas",
        apiIntro:
          "Superficie CRUD completa para creación de contactos, enlace de cuentas y canales de comunicación.",
      },
      leads: {
        title: "Captación, Calificación y Doble Conversión de Prospectos",
        description:
          "Ingesta multicanal de prospectos, control de duplicados y rutas flexibles de conversión.",
        intro:
          "Los prospectos representan clientes potenciales originados en formularios web o prospección directa.",
        intakeTitle: "Validación de Entrada, Deduplicación y Cuotas Diarias",
        intakeIntro:
          "Verificaciones automáticas de colisión de espacio, duplicados de correo y límite de 1.000 prospectos diarios.",
        lifecycleTitle: "Ciclo de Vida del Prospecto y Máquina de Estados",
        lifecycleIntro:
          "Estados deterministas: Nuevo, En Proceso, Calificado, Convertido o Descalificado.",
        conversionTitle: "Rutas de Doble Conversión y Creación Configurable de Tratos",
        conversionIntro:
          "Los prospectos calificados pueden generar un inquilino o una oportunidad, de forma automática o manual con bloqueo de retroceso.",
        apiTitle: "Puntos Finales REST de Prospectos",
        apiIntro:
          "Abarca rutas públicas para formularios de contacto y rutas administrativas protegidas.",
      },
      opportunities: {
        title: "Ciclo de Vida de Oportunidades y Velocidad Kanban",
        description:
          "Motor integral de acuerdos comerciales con 5 invariantes obligatorias (PD-1 a PD-5) y Kanban accesible.",
        intro:
          "Las oportunidades son el motor de ingresos de SCRIPE CRM y avanzan a través de fases configurables.",
        invariantsTitle: "Las 5 Invariantes Obligatorias del Pipeline (PD-1 a PD-5)",
        invariantsIntro:
          "PD-1 Verificación de parte; PD-2 Progresión por grafo dirigido; PD-3 Preservación de estado al reabrir; PD-4 Resultados de cierre segregados; PD-5 Motor FX multidivisa de triple valor.",
        concurrencyTitle: "Concurrencia RowVersion en Base64 y Enmascaramiento FLS",
        concurrencyIntro:
          "Evita pérdidas de datos por concurrencia y oculta importes financieros a usuarios sin privilegios.",
        kanbanTitle: "Arquitectura del Tablero Kanban Interactivo",
        kanbanIntro:
          "Desarrollado con React + Vite y @core/ui/* con accesibilidad por teclado WCAG 2.1 AA y totales en cabecera.",
        apiTitle: "Puntos Finales REST de Oportunidades",
        apiIntro:
          "Comandos de avance de etapa, cierres ganados/perdidos, reapertura y consultas agrupadas para Kanban.",
      },
      pipeline: {
        title: "Estudio de Administración del Pipeline Predeterminado",
        description:
          "Gobernanza de etapas dinámicas (1..N), orden de permutación contigua y pruebas de alcance.",
        intro:
          "Permite a los administradores configurar su flujo de ventas protegiendo las oportunidades activas contra corrupción.",
        governanceTitle: "Gobernanza y Arquitectura de Etapas Dinámicas (1..N)",
        governanceIntro:
          "Pipelines completamente dinámicos: los inquilinos pueden iniciar con 2 etapas simples o escalar a flujos empresariales complejos.",
        rulesTitle: "Orden de Permutación y Puerta Previa a la Propuesta",
        rulesIntro:
          "Exige una secuencia continua de 1 a N y obliga a que exista una fase de evaluación previa a la propuesta formal.",
        apiTitle: "Puntos Finales REST de Configuración de Pipeline",
        apiIntro:
          "Rutas para consultar y actualizar el pipeline de forma atómica en dos fases en PostgreSQL.",
      },
      workflowStudio: {
        title: "Estudio de Flujo 2D Soberano y Motor Dinámico",
        description:
          "Lienzo interactivo de flujo 2D, geometría de 8 puertos, aristas ortogonales SVG y columnas Kanban desacopladas.",
        intro:
          "Permite diseñar grafos personalizados de progresión de acuerdos con etapas arbitrarias (1..N), rutas bidireccionales y puertas de validación.",
        canvasTitle: "Arquitectura Gráfica 2D y Geometría de Conexión de 8 Puertos",
        canvasIntro:
          "Lienzo vectorial con 8 puntos de anclaje por nodo que permite trazados ortogonales limpios sin cruces de líneas.",
        validatorsTitle: "Puertas de Validación de Salida y Campos Personalizados",
        validatorsIntro:
          "Antes de cambiar de etapa se verifican reglas estrictas: importe positivo, fecha límite, verificación de parte, decisor y campos a medida.",
        boardMappingTitle: "Desacoplamiento entre Grafo de Flujo y Columnas del Tablero Kanban",
        boardMappingIntro:
          "El grafo de transición dirigido está totalmente separado de la disposición visual de las columnas del tablero Kanban.",
        apiTitle: "Puntos Finales REST del Estudio de Flujo",
        apiIntro:
          "Rutas para guardar coordenadas de nodos, validar conectividad y asignar columnas del tablero.",
      },
      settings: {
        title: "Gobernanza de CRM, Ajustes de Dos Niveles y Motor FX",
        description:
          "Arquitectura de configuración de dos niveles para gobernanza del inquilino y preferencias de usuario con motor FX de triple valor.",
        intro:
          "Separa las políticas organizativas de toda la empresa de las preferencias de visualización personales de cada vendedor.",
        archTitle: "Arquitectura de Dos Niveles: Alcance de Inquilino vs. Usuario",
        archIntro:
          "Distinción clara entre control corporativo y productividad personal, protegida mediante permisos estrictos.",
        fxEngineTitle: "Arquitectura de Instantánea de Tipo de Cambio de Triple Valor",
        fxEngineIntro:
          "Registra en cada operación el importe original, la conversión a divisa base y la tasa de cambio exacta en UTC.",
        apiTitle: "Puntos Finales REST de Ajustes y Contratos",
        apiIntro:
          "Superficie unificada para consulta combinada, mutaciones de gobernanza y ajustes personales del usuario.",
      },
      activities: {
        title: "Mesa de Ejecución Comercial y Cronología de Actividades",
        description:
          "Registro cronológico inmutable de interacciones y delegación de tareas a WorkManagement sin claves foráneas.",
        intro:
          "Espacio integrado para comerciales para registrar llamadas, reuniones, notas y tareas de seguimiento.",
        archTitle: "Propiedad de la Cronología e Invariante D5/B",
        archIntro:
          "CRM posee el registro cronológico; las tareas de seguimiento se crean en WorkManagement mediante GUIDs lógicos.",
        deskTitle: "Diseño de la Mesa de Ventas y Vista Dividida",
        deskIntro:
          "Interfaz en dos paneles que muestra el contexto del cliente a la izquierda y el historial cronológico a la derecha.",
        tasksTitle: "Flujo de Delegación de Tareas a WorkManagement",
        tasksIntro:
          "Convierte compromisos de reuniones en tareas operativas con fechas de vencimiento y responsables.",
        apiTitle: "Puntos Finales REST de Actividades",
        apiIntro:
          "Permite consultar historiales, registrar interacciones completadas y programar tareas de seguimiento.",
      },
    },
  },
};
