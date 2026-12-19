/**
 * Docs page locale — ES
 * Tutorials & Developer Master Class Documentation
 */
export const es = {
  tutorials: {
    crossModContracts: {
      title: "Clase Maestra: Contratos Entre Módulos y Eventos AstraFlow",
      description:
        "Arquitectura de microservicios autónoma: Desacoplamiento de módulos con GUID lógicos, mensajes de outbox transaccionales y consumidores idempotentes.",
      intro:
        "Las claves foráneas físicas entre módulos destruyen la autonomía. En esta clase maestra aprenderá a conectar módulos autónomos utilizando GUID lógicos y eventos de outbox AstraFlow.",
    },
    dbCryptoMig: {
      title: "Clase Maestra: Migraciones Multi-BD y Cifrado de Sobre",
      description:
        "Guía arquitectónica: Gestión de migraciones multi-base de datos en PostgreSQL, SQL Server y Oracle con cifrado de sobre a nivel de campo.",
      intro:
        "Las plataformas deportivas empresariales requieren protección criptográfica militar para credenciales de pago. En este tutorial, dominará la arquitectura multi-base de datos de SCRIPE.",
    },
    foundationsGroup: {
      title: "Guías Fundamentales",
    },
    masterClassGroup: {
      title: "Clase Magistral de Herramientas de Desarrollo",
    },
    masterModuleGen: {
      title: "Clase Maestra: Generación de Módulos de Extremo a Extremo",
      description:
        "Clase maestra paso a paso: Creación de un módulo de facturación listo para producción con manejadores CQRS, migraciones multi-BD y frontend React + Vite MVVM.",
      intro:
        "En esta clase maestra completa, creará una funcionalidad de facturación completa para la plataforma SCRIPE siguiendo estrictas directrices de DDD y Arquitectura Limpia.",
    },
    qualityGate: {
      title: "Clase Maestra: Puerta de Verificación Universal de 5 Etapas",
      description:
        "Ingeniería de cero defectos: Aplicación de la estricta batería de verificación que abarca lint, formato, compilación backend, frontend y paridad en 7 idiomas.",
      intro:
        "En el ciclo de entrega de SCRIPE, ninguna solicitud de extracción se fusiona sin pasar la Puerta de Verificación Universal.",
    },
    studioSchemaCanvas: {
      title: "Clase Maestra: Modelado Relacional Visual en el Lienzo de Studio",
      description:
        "Dominio del diseño de esquemas complejos: Visualización de relaciones 1:1, 1:N y N:N, notación pata de gallo e índices de borrado suave.",
      intro:
        "Visualizar las relaciones entre entidades elimina la sobrecarga cognitiva y previene errores de dependencia cíclica. En este tutorial, diseñará un sistema de torneos en el Lienzo de Studio.",
    },
    userJourneysGroup: {
      title: "Escenarios de Recorrido de Usuario",
    },
    addModule: {
      title: "Slices de Módulos Frontend y MVVM",
      description:
        "Clase magistral paso a paso sobre cómo estructurar e integrar submódulos de frontend usando Clean Architecture y patrones MVVM.",
      intro:
        "Guía completa para desarrolladores sobre la creación de submódulos frontend robustos y mantenibles en SCRIPE, siguiendo límites de capas estrictos.",
      prerequisitesTitle: "Requisitos previos",
      stepsTitle: "Guía de implementación paso a paso",
      structureTitle: "Paso 1: Estructura de directorios y jerarquía de archivos",
      entityTitle: "Paso 2: Entidad de dominio y contratos",
      repoTitle: "Paso 3: Capa de servicio, mapeador y repositorio",
      viewModelTitle: "Paso 4: Gancho ViewModel y lógica de estado",
      viewTitle: "Paso 5: Vista de presentación y componentes de interfaz",
      diTitle: "Paso 6: Registro en el contenedor de inyección de dependencias",
      routeTitle: "Paso 7: Vinculación de página en TanStack Router",
      checklist:
        "Asegúrese de que todos los archivos tengan tipos, pasen linter estricto y no tengan dependencias circulares antes de confirmar.",
      step1Title: "Paso 1: Creación de estructura de directorios",
      step1Desc:
        "Organice su submódulo en carpetas domain, data y presentation bajo src/modules/{module-name}/{sub-module}/.",
      step2Title: "Paso 2: Definición de entidad de dominio y contratos",
      step2Desc:
        "Cree modelos de dominio enriquecidos con actualizaciones inmutables e interfaces de repositorio en la capa de dominio.",
      step3Title: "Paso 3: Implementación de servicio de datos y repositorio",
      step3Desc:
        "Implemente objetos de transferencia de datos, servicios HTTP con IApiService, mapeadores e implementaciones de repositorio.",
      step4Title: "Paso 4: Creación del hook ViewModel",
      step4Desc:
        "Aproveche useCrudViewModel con TanStack Query para gestionar paginación, ordenación, búsqueda y mutaciones.",
      step5Title: "Paso 5: Construcción de componentes de presentación",
      step5Desc:
        "Construya vistas utilizando componentes del sistema de diseño @core/ui, evitando controles de formulario HTML sin procesar.",
      step6Title: "Paso 6: Registro en el contenedor DI",
      step6Desc:
        "Conecte el nuevo servicio y repositorio en el contenedor di.ts del módulo con getters diferidos.",
      step7Title: "Paso 7: Integración de página de ruta en React + Vite",
      step7Desc:
        "Exponga la funcionalidad a través de TanStack Router bajo src/app/(modules)/{route}/page.tsx con los metadatos adecuados.",
    },
    addBackendModule: {
      title: "Clean Architecture en Backend y CQRS",
      description:
        "Tutorial completo sobre la creación de módulos de backend en .NET 10 con AstraFlow CQRS, multitenencia de EF Core y despacho de eventos outbox.",
      intro:
        "Profundice en la creación de módulos de backend de nivel empresarial adheridos a los principios DDD de SCRIPE, el patrón Result y esquemas aislados.",
      prerequisitesTitle: "Requisitos previos",
      stepsTitle: "Guía de arquitectura paso a paso",
      structureTitle: "Paso 1: Arquitectura de la solución y estructura de proyectos",
      entityTitle: "Paso 2: Modelado de dominio y entidades auditables",
      commandTitle: "Paso 3: Comandos, controladores y validadores de AstraFlow",
      diTitle: "Paso 4: Infraestructura y persistencia con EF Core",
      controllerTitle: "Paso 5: Controladores de API web de ASP.NET Core",
      registerTitle: "Paso 6: Inicialización del módulo monolítico y cableado DI",
      migrationNote: "Paso 7: Generación y ejecución de migraciones de base de datos",
      step1Title: "Paso 1: Creación de la solución del módulo",
      step1Desc:
        "Cree proyectos Domain, Application e Infrastructure siguiendo las reglas de límites de Clean Architecture.",
      step2Title: "Paso 2: Construcción de la entidad de dominio",
      step2Desc:
        "Derive entidades de AuditableEntity con identidad Guid, tokens de concurrencia optimista y eventos de dominio.",
      step3Title: "Paso 3: Comandos y consultas CQRS",
      step3Desc:
        "Cree controladores de solicitudes AstraFlow que devuelvan Result<T> junto con reglas de validación FluentValidation.",
      step4Title: "Paso 4: Persistencia y configuraciones de entidad",
      step4Desc:
        "Configure esquemas aislados de PostgreSQL/SQL Server, mapeos de entidades, índices y tablas outbox en EF Core.",
      step5Title: "Paso 5: Exposición de controladores de API",
      step5Desc:
        "Exponga puntos finales REST versionados que devuelvan envolturas de error compatibles con RFC 7807 y respuestas Result.",
      step6Title: "Paso 6: Ensamblado de inyección de dependencias",
      step6Desc:
        "Registre servicios, controladores AstraFlow y trabajadores en segundo plano en la extensión de colección de servicios.",
      step7Title: "Paso 7: Generación de migraciones multibasedatos",
      step7Desc:
        "Genere migraciones de EF Core específicas del proveedor utilizando la CLI scripe db con verificación de esquemas.",
      step8Title: "Paso 8: Pruebas automatizadas y verificación",
      step8Desc:
        "Escriba pruebas unitarias y de integración para verificar el comportamiento de los controladores y transacciones.",
    },
    ujGettingStarted: {
      title: "Viaje de Primeros Pasos",
      description:
        "Recorrido de extremo a extremo desde el clon inicial del repositorio hasta el despliegue de infraestructura multitenant y el inicio de sesión en SCRIPE Studio.",
      intro:
        "Experimente un tutorial completo para inicializar el ecosistema SCRIPE, verificar comprobaciones de salud y aprovisionar su primer inquilino.",
      infoTitle: "Nota de inicio rápido",
      infoContent:
        "Asegúrese de que Docker Desktop esté en ejecución antes de iniciar los servicios de infraestructura de desarrollo.",
      step1Title: "Paso 1: CLI de desarrollador y arranque local de la plataforma",
      step1Desc:
        "Clone el repositorio, inicie PostgreSQL, Redis, MinIO, RabbitMQ e inicie servidores de desarrollo.",
      step2Title: "Paso 2: Exploración de Swagger, API Playground y herramientas CLI",
      step2Desc:
        "Acceda a la documentación de Swagger, compruebe las sondas de preparación del clúster e interactúe con la suite CLI.",
      toolCli: "CLI de SCRIPE",
      toolCliDesc:
        "Herramientas potentes de línea de comandos para generación de módulos, migraciones y flujos de trabajo.",
      toolSwagger: "Swagger y OpenAPI",
      toolSwaggerDesc:
        "Explorador interactivo de API REST que detalla endpoints, autenticación y esquemas de solicitud.",
      toolHealth: "Sondas de preparación",
      toolHealthDesc:
        "Monitoreo en vivo del estado de disponibilidad de PostgreSQL, Redis, RabbitMQ y MinIO.",
      step3Title: "Paso 3: Primer inicio de sesión de Super-Admin y configuración de seguridad",
      step3Desc:
        "Cree o autentique la cuenta del superadministrador raíz de la plataforma con autenticación de dos factores obligatoria.",
      mfaNoticeTitle: "Requisito de seguridad MFA",
      mfaNoticeContent:
        "Los roles de SuperAdmin requieren estrictamente verificación de contraseña de un solo uso (TOTP) para todas las acciones de escritura.",
      stepEditionsTitle: "Requisito previo: Definición de ediciones y derechos",
      stepEditionsDesc:
        "Establezca ediciones comerciales, puertas de características y cuotas de recursos mediante el módulo Entitlements.",
      step4Title: "Paso 4: Aprovisionamiento multiinquilino y enlace de dominio",
      step4Desc:
        "Aprovisione organizaciones inquilinas, asigne niveles comerciales, configure subdominios y aísle esquemas de datos.",
      stepOrgCoreTitle: "Paso 5: Jerarquía organizacional de 5 niveles",
      stepOrgCoreDesc:
        "Modele unidades de negocio, sucursales regionales, departamentos, centros de costes y equipos en Organization Core.",
      step6Title: "Paso 6: Personalización de marca visual y login de Studio",
      step6Desc:
        "Personalice paletas de colores, tipografía, logotipos de la organización y diseños de paneles de autenticación.",
    },
    ujVenueBooking: {
      title: "Viaje de Reserva de Espacios",
      description:
        "Recorrido exhaustivo por la configuración de sedes, bloqueo de franjas horarias en tiempo real y ciclo de vida de reservas.",
      intro:
        "Explore el flujo de trabajo completo de operaciones de instalaciones deportivas desde la creación de pistas hasta el registro de entrada.",
      infoTitle: "Guarda de concurrencia",
      infoContent:
        "El bloqueo distribuido de Redis previene reservas duplicadas en intentos simultáneos de clientes.",
      step1Title: "Paso 1: Configuración de campus e instalaciones",
      step1Desc:
        "Defina campus deportivos, pabellones cubiertos, campos al aire libre, tipos de superficie y horarios de apertura.",
      step2Title: "Paso 2: Disponibilidad en tiempo real y bloqueo de franjas",
      step2Desc:
        "Consulte horarios dinámicos de pistas y adquiera bloqueos distribuidos transitorios en las franjas seleccionadas.",
      step3Title: "Paso 3: Reserva del cliente y flujo de pago",
      step3Desc:
        "Envíe detalles de la reserva, calcule precios dinámicos y cambie el estado de Pendiente a Reservado.",
      step4Title: "Paso 4: Asignación de equipamiento y entrenadores",
      step4Desc:
        "Adjunte material de alquiler, paquetes de iluminación y sesiones de entrenamiento a reservas activas.",
      step5Title: "Paso 5: Registro mediante código QR y control de acceso",
      step5Desc:
        "Genere pases QR cifrados y con límite de tiempo para verificación de tornos y entrada de usuarios.",
    },
    ujPricingFinance: {
      title: "Viaje de Precios y Finanzas",
      description:
        "Clase magistral sobre configuración de matrices de precios dinámicos, pasarelas de pago y contabilidad de partida doble.",
      intro:
        "Siga las operaciones financieras desde el cálculo de tarifas según demanda hasta la conciliación contable multimoneda.",
      infoTitle: "Garantía de partida doble",
      infoContent:
        "Cada transacción en el libro mayor impone estrictamente que los débitos sean iguales a los créditos sin errores de redondeo.",
      step1Title: "Paso 1: Reglas de tarifas dinámicas y precios pico",
      step1Desc:
        "Establezca multiplicadores para horas punta, recargos de fin de semana y niveles de descuento para socios.",
      step2Title: "Paso 2: Pago e intención de pago",
      step2Desc:
        "Inicie sesiones de pago seguras mediante Stripe, Fawry o HyperPay con verificación criptográfica de firmas.",
      step3Title: "Paso 3: Ingestión de webhooks y confirmación de transacciones",
      step3Desc:
        "Gestione webhooks asíncronos de proveedores de pago de forma idempotente con el patrón transactional outbox.",
      step4Title: "Paso 4: Asiento contable de partida doble",
      step4Desc:
        "Registre automáticamente asientos contables equilibrados de débito y crédito en cuentas de ingresos, impuestos y cobros.",
      step5Title: "Paso 5: Facturación automatizada y cumplimiento tributario",
      step5Desc:
        "Emita facturas electrónicas con resúmenes criptográficos QR integrados y trazabilidad de auditoría.",
    },
    ujWorkforceCrm: {
      title: "Viaje de Gestión de Personal y CRM",
      description:
        "Guía detallada sobre incorporación de empleados, cuadrantes de entrenadores, nóminas y registros de relaciones con clientes.",
      intro:
        "Optimice la administración del personal deportivo, seguimiento de certificaciones de entrenadores, turnos e interacciones CRM.",
      infoTitle: "Control de acceso basado en roles",
      infoContent:
        "Los perfiles de empleados y los datos de compensación están protegidos por permisos PBAC granulares.",
      step1Title: "Paso 1: Incorporación de personal y configuración de perfiles",
      step1Desc:
        "Cree registros de empleados, asigne contratos laborales, registre documentos de identidad y configure grupos de permisos.",
      step2Title: "Paso 2: Matriz de habilidades y certificaciones de entrenadores",
      step2Desc:
        "Supervise certificaciones de RCP, licencias deportivas, fechas de caducidad y recordatorios automáticos de renovación.",
      step3Title: "Paso 3: Planificación de turnos y calendarios de disponibilidad",
      step3Desc:
        "Construya cuadrantes semanales de personal, gestione solicitudes de cambio de turno y coberturas de instalaciones.",
      step4Title: "Paso 4: Perfil 360 del cliente y fidelización",
      step4Desc:
        "Mantenga registros unificados de clientes con historial de reservas, niveles de membresía, preferencias e incidencias.",
      step5Title: "Paso 5: Nóminas y cálculo de comisiones por hora",
      step5Desc:
        "Calcule las liquidaciones mensuales del personal en función de horas de pista registradas, clases privadas y comisiones.",
    },
    ujCustomFieldsPlugins: {
      title: "Viaje de Campos Personalizados y Plugins",
      description:
        "Tutorial completo sobre cómo extender entidades de la plataforma con campos personalizados cifrados y registrar plugins en sandbox.",
      intro:
        "Aprenda a modificar modelos de datos dinámicamente en tiempo de ejecución sin tiempo de inactividad de base de datos.",
      infoTitle: "Seguridad e integridad de esquemas",
      infoContent:
        "Los valores de campos personalizados dinámicos se almacenan en documentos JSON cifrados con validación JSON Schema.",
      step1Title: "Paso 1: Definición de metadatos de campos personalizados",
      step1Desc:
        "Cree definiciones de campos con tipos de datos, reglas de validación, marcas de cifrado y visibilidad por inquilino.",
      step2Title: "Paso 2: Extensión de esquema y renderizado dinámico de formularios",
      step2Desc:
        "Vincule atributos personalizados a entidades principales como Sedes o Reservas con renderizado automático en Studio.",
      step3Title: "Paso 3: Arquitectura de plugins y registro en sandbox",
      step3Desc:
        "Desarrolle paquetes de plugins independientes que expongan puntos de extensión, widgets de interfaz y eventos AstraFlow.",
      step4Title: "Paso 4: Hooks de ciclo de vida y ejecución segura en WebAssembly",
      step4Desc:
        "Ejecute lógica de negocio de plugins de forma segura en un entorno aislado WebAssembly con permisos restringidos.",
    },
    ujComplianceGovernance: {
      title: "Viaje de Cumplimiento y Gobernanza",
      description:
        "Clase magistral para delegados de protección de datos sobre derecho al olvido GDPR, análisis forense y auditorías SOC2.",
      intro:
        "Garantice un cumplimiento estricto de las normativas internacionales de privacidad, registro inmutable de auditoría y exportación forense.",
      infoTitle: "Registro inmutable de auditoría",
      infoContent:
        "Las entradas de auditoría están encadenadas criptográficamente en almacenamiento de sólo adición para garantizar no repudio.",
      step1Title: "Paso 1: Monitorización en tiempo real de incidentes de seguridad",
      step1Desc:
        "Supervise fallos de autenticación, picos de límite de tasa e intentos de escalada de privilegios en tiempo real.",
      step2Title: "Paso 2: Análisis forense de registros de auditoría del sistema",
      step2Desc:
        "Consulte pistas de auditoría estructuradas con filtrado de inquilino, atribución de actor e historiales de cambios.",
      step3Title: "Paso 3: Solicitud de supresión de datos según GDPR (DSR)",
      step3Desc:
        "Ejecute solicitudes automatizadas de derecho al olvido con anonimización en cascada a través de todos los esquemas.",
      step4Title: "Paso 4: Paneles ejecutivos de BI y transmisión de eventos",
      step4Desc:
        "Transmita telemetría de cumplimiento a ClickHouse y visualice indicadores clave de gobernanza en paneles ejecutivos.",
    },
  },
};
