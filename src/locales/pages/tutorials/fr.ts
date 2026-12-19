/**
 * Docs page locale — FR
 * Tutorials & Developer Master Class Documentation
 */
export const fr = {
  tutorials: {
    crossModContracts: {
      title: "Master Class : Contrats Inter-modules et Événements AstraFlow",
      description:
        "Architecture de microservices autonome : découplage des modules avec des GUID logiques, des messages d'outbox transactionnels et des consommateurs idempotents.",
      intro:
        "Les clés étrangères physiques entre modules détruisent l'autonomie. Apprenez à connecter des modules autonomes à l'aide de GUID logiques et d'événements outbox AstraFlow.",
    },
    dbCryptoMig: {
      title: "Master Class : Migrations Multi-BD et Chiffrement d'Enveloppe",
      description:
        "Guide architectural : gestion des migrations multi-bases de données sur PostgreSQL, SQL Server et Oracle avec chiffrement d'enveloppe au niveau du champ.",
      intro:
        "Les plateformes sportives d'entreprise nécessitent une protection cryptographique militaire pour les identifiants de paiement. Maîtrisez l'architecture multi-base de données de SCRIPE.",
    },
    foundationsGroup: {
      title: "Guides Fondamentaux",
    },
    masterClassGroup: {
      title: "Master Class Outils Développeur",
    },
    masterModuleGen: {
      title: "Master Class : Génération de Modules de Bout en Bout",
      description:
        "Master class étape par étape : création d'un module de facturation prêt pour la production avec gestionnaires CQRS, migrations multi-BD et frontend React + Vite MVVM.",
      intro:
        "Dans cette master class complète, vous construirez une capacité de facturation complète pour la plateforme SCRIPE en suivant les directives strictes de DDD et Clean Architecture.",
    },
    qualityGate: {
      title: "Master Class : Porte de Vérification Universelle en 5 Étapes",
      description:
        "Ingénierie zéro défaut : application de la stricte batterie de vérification comprenant lint, format, compilation backend, frontend et parité en 7 langues.",
      intro:
        "Dans le cycle de livraison de SCRIPE, aucune pull request ne peut être fusionnée sans passer la Porte de Vérification Universelle.",
    },
    studioSchemaCanvas: {
      title: "Master Class : Modélisation Relationnelle Visuelle sur le Canevas Studio",
      description:
        "Maîtrise de la conception de schémas complexes : visualisation des relations 1:1, 1:N et N:N, notation en patte de corbeau et index de suppression réversible.",
      intro:
        "La visualisation des relations entre entités élimine la surcharge cognitive et évite les dépendances cycliques. Concevez un système de tournoi sur le Canevas Studio.",
    },
    userJourneysGroup: {
      title: "Scénarios de Parcours Utilisateur",
    },
    addModule: {
      title: "Slices de Modules Frontend & MVVM",
      description:
        "Masterclass étape par étape sur la création, la structuration et l'intégration de sous-modules frontend via Clean Architecture et MVVM.",
      intro:
        "Guide complet pour concevoir des sous-modules frontend robustes et maintenables dans SCRIPE, respectant les frontières de couches et le flux d'état MVVM.",
      prerequisitesTitle: "Prérequis",
      stepsTitle: "Guide d'implémentation étape par étape",
      structureTitle: "Étape 1 : Structure des répertoires et hiérarchie des fichiers",
      entityTitle: "Étape 2 : Entité de domaine et contrats",
      repoTitle: "Étape 3 : Service de données, mapper et dépôt",
      viewModelTitle: "Étape 4 : Hook ViewModel et logique d'état",
      viewTitle: "Étape 5 : Vue de présentation et composants d'interface",
      diTitle: "Étape 6 : Enregistrement dans le conteneur d'injection de dépendances",
      routeTitle: "Étape 7 : Liaison de page dans TanStack Router",
      checklist:
        "Assurez-vous que tous les fichiers sont typés, valident le linter strict et ne créent aucune dépendance circulaire avant de valider.",
      step1Title: "Étape 1 : Génération de l'arborescence des dossiers",
      step1Desc:
        "Organisez votre sous-module en dossiers domain, data et presentation sous src/modules/{module-name}/{sub-module}/.",
      step2Title: "Étape 2 : Définition de l'entité de domaine et des contrats",
      step2Desc:
        "Créez des modèles de domaine riches avec mises à jour immuables et interfaces de dépôt dans la couche domaine.",
      step3Title: "Étape 3 : Implémentation du service de données et du dépôt",
      step3Desc:
        "Implémentez les objets de transfert de données, services HTTP avec IApiService, mappers et implémentations de dépôt.",
      step4Title: "Étape 4 : Conception du hook ViewModel",
      step4Desc:
        "Tirez parti de useCrudViewModel avec TanStack Query pour gérer la pagination, le tri, la recherche et les mutations.",
      step5Title: "Étape 5 : Construction des composants de présentation UI",
      step5Desc:
        "Construisez les vues à l'aide des composants du système de design @core/ui, en évitant les éléments de formulaire HTML natifs.",
      step6Title: "Étape 6 : Enregistrement dans le conteneur DI",
      step6Desc:
        "Raccordez le nouveau service et dépôt dans le conteneur di.ts du module avec des accesseurs différés.",
      step7Title: "Étape 7 : Intégration de la page de routage React + Vite",
      step7Desc:
        "Exposez la fonctionnalité via TanStack Router sous src/app/(modules)/{route}/page.tsx avec les métadonnées requises.",
    },
    addBackendModule: {
      title: "Clean Architecture Backend & CQRS",
      description:
        "Tutoriel complet sur la création de modules backend en .NET 10 avec AstraFlow CQRS, EF Core multi-tenant et boîte d'envoi outbox.",
      intro:
        "Plongez dans la création de modules backend professionnels respectant les principes SCRIPE DDD, le modèle Result et des schémas de base isolés.",
      prerequisitesTitle: "Prérequis",
      stepsTitle: "Guide d'architecture étape par étape",
      structureTitle: "Étape 1 : Architecture de la solution et structure du projet",
      entityTitle: "Étape 2 : Modélisation du domaine et entités auditables",
      commandTitle: "Étape 3 : Commandes, gestionnaires et validateurs AstraFlow",
      diTitle: "Étape 4 : Infrastructure et persistance EF Core",
      controllerTitle: "Étape 5 : Contrôleurs Web API ASP.NET Core",
      registerTitle: "Étape 6 : Démarrage du module monolithique et câblage DI",
      migrationNote: "Étape 7 : Génération et exécution des migrations de base de données",
      step1Title: "Étape 1 : Création de la solution du module",
      step1Desc:
        "Créez les projets Domain, Application et Infrastructure en respectant les frontières de Clean Architecture.",
      step2Title: "Étape 2 : Construction de l'entité de domaine",
      step2Desc:
        "Dérivez les entités de AuditableEntity avec identifiant Guid, jetons d'accès concurrentiel et événements de domaine.",
      step3Title: "Étape 3 : Commandes et requêtes CQRS",
      step3Desc:
        "Construisez des gestionnaires AstraFlow retournant Result<T> avec des règles de validation FluentValidation.",
      step4Title: "Étape 4 : Persistance et configurations d'entités",
      step4Desc:
        "Configurez des schémas PostgreSQL/SQL Server isolés, mappages d'entités, index et tables outbox dans EF Core.",
      step5Title: "Étape 5 : Exposition des contrôleurs d'API",
      step5Desc:
        "Exposez des points de terminaison REST versionnés renvoyant des enveloppes d'erreur RFC 7807 et des réponses Result.",
      step6Title: "Étape 6 : Assemblage de l'injection de dépendances",
      step6Desc:
        "Enregistrez services, gestionnaires AstraFlow et tâches d'arrière-plan dans l'extension de collection de services.",
      step7Title: "Étape 7 : Génération de migrations multi-bases de données",
      step7Desc:
        "Générez des migrations EF Core propres au fournisseur via la CLI scripe db avec validation de schéma.",
      step8Title: "Étape 8 : Tests automatisés et vérification",
      step8Desc:
        "Rédigez des tests unitaires et d'intégration pour valider le comportement des gestionnaires et les transactions.",
    },
    ujGettingStarted: {
      title: "Parcours de Démarrage",
      description:
        "Parcours de bout en bout depuis le clonage initial du dépôt jusqu'au démarrage de l'infrastructure multi-tenant et la connexion à SCRIPE Studio.",
      intro:
        "Découvrez un guide pas à pas complet pour démarrer l'écosystème SCRIPE, vérifier les sondes de santé et provisionner votre premier locataire.",
      infoTitle: "Note de démarrage rapide",
      infoContent:
        "Assurez-vous que Docker Desktop fonctionne avant de lancer les services d'infrastructure de développement.",
      step1Title: "Étape 1 : CLI de développement et démarrage local",
      step1Desc:
        "Clonez le dépôt, démarrez PostgreSQL, Redis, MinIO, RabbitMQ et lancez les serveurs de développement.",
      step2Title: "Étape 2 : Découverte de Swagger, du Playground API et de la CLI",
      step2Desc:
        "Consultez la documentation Swagger, vérifiez les sondes de préparation du cluster et utilisez les outils de la CLI.",
      toolCli: "CLI SCRIPE",
      toolCliDesc:
        "Outils puissants en ligne de commande pour la génération de modules, migrations et flux de travail.",
      toolSwagger: "Swagger & OpenAPI",
      toolSwaggerDesc:
        "Explorateur d'API REST interactif détaillant les endpoints, l'authentification et les schémas de requête.",
      toolHealth: "Sondes de préparation",
      toolHealthDesc:
        "Surveillance de l'état de santé en temps réel de PostgreSQL, Redis, RabbitMQ et MinIO.",
      step3Title: "Étape 3 : Première connexion Super-Admin et sécurité",
      step3Desc:
        "Créez ou authentifiez le compte super-administrateur racine avec authentification à deux facteurs obligatoire.",
      mfaNoticeTitle: "Exigence de sécurité MFA",
      mfaNoticeContent:
        "Les rôles SuperAdmin nécessitent obligatoirement la validation par mot de passe à usage unique (TOTP) pour les écritures.",
      stepEditionsTitle: "Prérequis : Définition des éditions et des droits",
      stepEditionsDesc:
        "Définissez des éditions commerciales, restrictions de fonctionnalités et quotas via le module Entitlements.",
      step4Title: "Étape 4 : Provisionnement multi-tenant et domaine personnalisé",
      step4Desc:
        "Provisionnez des organisations locataires, attribuez des niveaux commerciaux, configurez les sous-domaines et isolez les schémas.",
      stepOrgCoreTitle: "Étape 5 : Hiérarchie organisationnelle à 5 niveaux",
      stepOrgCoreDesc:
        "Modélisez unités opérationnelles, agences régionales, départements, centres de coûts et équipes dans Organization Core.",
      step6Title: "Étape 6 : Personnalisation visuelle et écran de connexion Studio",
      step6Desc:
        "Personnalisez palettes de couleurs, typographie, logos d'organisation et mises en page divisées d'authentification.",
    },
    ujVenueBooking: {
      title: "Parcours Réservation de Terrains",
      description:
        "Visite complète de la configuration des complexes sportifs, du verrouillage de créneaux en temps réel et du cycle de vie des réservations.",
      intro:
        "Découvrez l'ensemble des opérations d'installations sportives de la création des terrains à l'enregistrement des joueurs.",
      infoTitle: "Garde de concurrence",
      infoContent:
        "Le verrouillage distribué Redis empêche les doubles réservations lors de tentatives simultanées de clients.",
      step1Title: "Étape 1 : Configuration du campus et des installations",
      step1Desc:
        "Définissez campus sportifs, gymnases couverts, terrains extérieurs, types de surfaces et horaires d'ouverture.",
      step2Title: "Étape 2 : Disponibilité en temps réel et verrouillage de créneaux",
      step2Desc:
        "Consultez les plannings dynamiques des terrains et appliquez des verrous temporaires sur les créneaux sélectionnés.",
      step3Title: "Étape 3 : Réservation client et flux de paiement",
      step3Desc:
        "Soumettez les informations de réservation, calculez la tarification dynamique et passez du statut En attente à Réservé.",
      step4Title: "Étape 4 : Attribution d'équipements et d'entraîneurs",
      step4Desc:
        "Ajoutez matériel de location, éclairage et séances de coaching certifié aux réservations de terrains actives.",
      step5Title: "Étape 5 : Enregistrement par code QR et contrôle d'accès",
      step5Desc:
        "Générez des laissez-passer QR chiffrés et temporaires pour la validation matérielle des tourniquets et l'accès des usagers.",
    },
    ujPricingFinance: {
      title: "Parcours Tarification & Finances",
      description:
        "Masterclass sur la configuration de matrices de prix dynamiques, traitement des passerelles de paiement et comptabilité en partie double.",
      intro:
        "Suivez les opérations financières du calcul des tarifs selon la demande jusqu'au rapprochement dans le plan comptable multidevise.",
      infoTitle: "Garantie de partie double",
      infoContent:
        "Chaque transaction du grand livre impose rigoureusement l'égalité débits/crédits sans aucune erreur d'arrondi.",
      step1Title: "Étape 1 : Règles tarifaires dynamiques et heures de pointe",
      step1Desc:
        "Définissez coefficients d'heures de pointe, majorations de week-end et remises pour abonnés.",
      step2Title: "Étape 2 : Paiement et création de l'intention de paiement",
      step2Desc:
        "Initiez des sessions de paiement sécurisées via Stripe, Fawry ou HyperPay avec vérification de signature cryptographique.",
      step3Title: "Étape 3 : Ingestion des webhooks et confirmation",
      step3Desc:
        "Traitez les webhooks asynchrones de prestataires de paiement de manière idempotente avec le pattern outbox transactionnel.",
      step4Title: "Étape 4 : Écriture au grand livre en partie double",
      step4Desc:
        "Comptabilisez automatiquement les écritures équilibrées de débit et crédit dans les comptes de produits, taxes et créances.",
      step5Title: "Étape 5 : Facturation automatisée et conformité TVA",
      step5Desc:
        "Émettez des factures fiscales électroniques conformes avec empreinte cryptographique QR intégrée et suivi d'audit.",
    },
    ujWorkforceCrm: {
      title: "Parcours Gestion du Personnel & CRM",
      description:
        "Guide approfondi couvrant l'accueil des employés, plannings d'entraîneurs, calcul des salaires et dossiers clients CRM.",
      intro:
        "Simplifiez l'administration du personnel sportif, le suivi des certifications d'entraîneurs, les plannings d'équipes et le CRM.",
      infoTitle: "Contrôle d'accès basé sur les rôles",
      infoContent:
        "Les profils du personnel et les données salariales sensibles sont strictement protégés par des permissions PBAC granulaires.",
      step1Title: "Étape 1 : Accueil du personnel et création du profil",
      step1Desc:
        "Créez les fiches du personnel, attribuez contrats de travail, pièces d'identité et configurez les groupes d'autorisations.",
      step2Title: "Étape 2 : Matrice de compétences et certifications des entraîneurs",
      step2Desc:
        "Suivez certifications de secourisme, diplômes d'entraîneur, dates d'expiration et rappels automatiques de renouvellement.",
      step3Title: "Étape 3 : Gestion des plannings et calendriers de disponibilité",
      step3Desc:
        "Établissez les plannings hebdomadaires, gérez les demandes d'échange et couvrez les besoins d'encadrement des installations.",
      step4Title: "Étape 4 : Vue client 360 et profils de fidélité",
      step4Desc:
        "Maintenez des dossiers clients unifiés avec historique des réservations, niveaux d'abonnement, préférences et tickets.",
      step5Title: "Étape 5 : Paie et calcul des commissions horaires",
      step5Desc:
        "Calculez les rémunérations mensuelles du personnel d'après les heures de terrain consignées, cours particuliers et commissions.",
    },
    ujCustomFieldsPlugins: {
      title: "Parcours Champs Personnalisés & Plugins",
      description:
        "Tutoriel complet sur l'extension des entités de la plateforme par champs personnalisés chiffrés et enregistrement de plugins en bac à sable.",
      intro:
        "Apprenez à modifier dynamiquement les modèles de données à l'exécution sans interruption de base de données.",
      infoTitle: "Garantie de sécurité du schéma",
      infoContent:
        "Les valeurs des champs personnalisés dynamiques sont stockées dans des documents JSON chiffrés validés par JSON Schema.",
      step1Title: "Étape 1 : Définition des métadonnées de champs personnalisés",
      step1Desc:
        "Créez des définitions de champs avec types de données, règles de validation, indicateurs de chiffrement et visibilité locataire.",
      step2Title: "Étape 2 : Extension de schéma et rendu dynamique de formulaires",
      step2Desc:
        "Liez des attributs personnalisés aux entités principales comme Lieu ou Réservation avec génération automatique dans Studio.",
      step3Title: "Étape 3 : Architecture de plugins et enregistrement en sandbox",
      step3Desc:
        "Concevez des packages de plugins autonomes exposant points d'extension, widgets d'interface et hooks d'événements AstraFlow.",
      step4Title: "Étape 4 : Hooks de cycle de vie et exécution WebAssembly sécurisée",
      step4Desc:
        "Exécutez la logique métier des plugins en toute sécurité dans un bac à sable WebAssembly isolé avec permissions restreintes.",
    },
    ujComplianceGovernance: {
      title: "Parcours Conformité & Gouvernance",
      description:
        "Masterclass opérationnelle pour délégués à la protection des données sur le droit à l'oubli RGPD, l'analyse légale et les audits SOC2.",
      intro:
        "Garantissez une conformité stricte aux exigences internationales de confidentialité, journalisation d'audit immuable et export légal.",
      infoTitle: "Registre d'audit immuable",
      infoContent:
        "Les écritures d'audit sont cryptographiquement chaînées dans un stockage en ajout seul pour garantir la non-répudiation.",
      step1Title: "Étape 1 : Surveillance en temps réel des incidents de sécurité",
      step1Desc:
        "Surveillez échecs d'authentification, dépassements de quotas d'appels et tentatives d'élévation de privilèges en temps réel.",
      step2Title: "Étape 2 : Analyse médico-légale des journaux d'audit",
      step2Desc:
        "Interrogez les pistes d'audit structurées avec filtrage par locataire, attribution des auteurs et diffs avant/après.",
      step3Title: "Étape 3 : Demande d'effacement des données RGPD (DSR)",
      step3Desc:
        "Exécutez des demandes automatisées de droit à l'effacement avec anonymisation en cascade sur tous les schémas modulaires.",
      step4Title: "Étape 4 : Tableaux de bord décisionnels BI et streaming d'événements",
      step4Desc:
        "Diffusez la télémétrie de conformité et de performance vers ClickHouse et visualisez les KPI sur tableaux de bord exécutifs.",
    },
  },
};
