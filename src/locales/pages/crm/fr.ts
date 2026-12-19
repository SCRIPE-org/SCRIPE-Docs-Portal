/**
 * SCRIPE CRM Product & Architecture Documentation Locales — FR
 * Traductions françaises pour le système SCRIPE CRM.
 */
export const fr = {
  modules: {
    crm: {
      overview: {
        title: "CRM Commercial & Moteur de Revenus",
        description:
          "Plateforme multi-tenant d'opérations commerciales unifiant Comptes 360, Contexte des Contacts, Qualification des Prospects, Progression des Opportunités avec Kanban, Studio de Workflow 2D, Gouvernance & Moteur Multi-Devises et Historique des Activités.",
        intro:
          "Le module SCRIPE CRM est le moteur commercial central destiné aux organisations sportives, exploitants de sites et clubs professionnels. Il orchestre l'ensemble du cycle de revenus, de l'acquisition multicanale des prospects et la déduplication jusqu'à la progression dynamique en 1..N étapes, le Kanban accessible, la modélisation graphique 2D, l'évaluation multi-devises et le journal d'activités immuable.",
        archTitle: "Fondations Architecturales & Périmètres du Système",
        archIntro:
          "Conçu selon la Clean Architecture .NET 10, AstraFlow CQRS et React + Vite MVVM avec isolation multi-DB (moteur PostgreSQL 18, SQL Server, Oracle). Conformément à l'invariante D5/B, aucun lien physique de clé étrangère n'existe entre modules ; les dépendances reposent sur des GUID logiques avec PartyKernel, Identity et WorkManagement.",
        featureAccounts: "Comptes Commerciaux 360",
        featureAccountsDesc:
          "Profils clients holistiques reliés aux organisations de PartyKernel avec cumul des valeurs d'opportunités et arborescence des contacts.",
        featureContacts: "Contexte des Contacts & Parties Prenantes",
        featureContactsDesc:
          "Fiches de contacts associées aux personnes de PartyKernel avec identification du contact principal et autorités décisionnelles.",
        featureLeads: "Acquisition & Double Conversion des Prospects",
        featureLeadsDesc:
          "Entrée multicanale avec liaison ABM, plafonds quotidiens et deux parcours de conversion avec verrouillage de rétrogradation.",
        featureOpportunities: "Cycle de Vie des Opportunités",
        featureOpportunitiesDesc:
          "Cycle de vente strict respectant les invariantes PD-1 à PD-5, transitions dirigées et moteur multi-devises à triple valeur.",
        featureKanban: "Tableau Kanban Interactif & Accessible",
        featureKanbanDesc:
          "Tableau visuel fluide avec compatibilité clavier WCAG 2.1 AA, totaux multi-devises en en-tête et annulation optimiste.",
        featurePipeline: "Administration du Pipeline par Défaut",
        featurePipelineDesc:
          "Gouvernance des flux de vente pour étapes dynamiques 1..N, probabilités de gain et validation des sorties d'étapes.",
        featureWorkflowStudio: "Studio de Workflow 2D Souverain",
        featureWorkflowStudioDesc:
          "Éditeur graphique 2D interactif avec nœuds à 8 ports, arêtes SVG orthogonales, portes de validation et mappage de colonnes découplé.",
        featureSettings: "Gouvernance d'Équipement Double Niveau & Moteur FX",
        featureSettingsDesc:
          "Règles d'organisation pour le locataire associées aux préférences du commercial, suivi instantané des taux de change et devise de référence.",
        featureActivities: "Desk d'Exécution Commerciale & Activités",
        featureActivitiesDesc:
          "Enregistrement chronologique immuable des interactions avec délégation de tâches à WorkManagement.",
        modelTitle: "Racines d'Agrégats du Domaine & Modèles",
        modelIntro:
          "Le modèle de domaine applique des règles strictes, des horodatages UTC et des jetons RowVersion Base64.",
        securityTitle: "Sécurité à 5 Niveaux, Masquage FLS & PBAC",
        securityIntro:
          "Gouverné par 32 permissions PBAC, la sécurité D4/B au niveau des lignes et le masquage FLS des données financières.",
        apiTitle: "Catalogue des Contrôleurs REST API du CRM",
        apiIntro:
          "Contrôleurs ASP.NET Core retournant des enveloppes standardisées selon le patron Result<T>.",
        providersSeedersTitle: "Fournisseurs de Module, Seeders, Droits et Espaces de Travail",
        providersSeedersIntro:
          "Intégration avec les fondations de la plateforme SCRIPE via des fournisseurs et seeders spécialisés.",
        endpointsNote:
          "Tous les points de terminaison de mutation requièrent des jetons Bearer JWT et des jetons RowVersion.",
      },
      accounts: {
        title: "Comptes Commerciaux 360",
        description:
          "Vision client unifiée 360, liaison aux organisations PartyKernel et indicateurs financiers.",
        intro:
          "Les comptes commerciaux représentent les entités légales, partenaires et sponsors sans duplication de métadonnées.",
        conceptTitle: "Intégration PartyKernel & Architecture Universelle des Parties",
        conceptIntro:
          "PartyKernel sert de référentiel unique pour l'identité, tandis que CRM gère la relation commerciale.",
        modelTitle: "Entité CrmAccountPartyRef & Projections 360",
        modelIntro:
          "Associe des références logiques de parties aux calculs de valeur client et aux droits d'accès.",
        securityTitle: "Sécurité D4/B & Masquage Financier FLS",
        securityIntro:
          "Les commerciaux ne consultent que les comptes assignés ; les montants sont masqués sans droits adéquats.",
        apiTitle: "Points de Terminaison REST Comptes & Contrats",
        apiIntro:
          "Fournit la recherche paginée, les détails 360, la création de comptes et la gestion des propriétaires.",
      },
      contacts: {
        title: "Contexte des Contacts & Parties Prenantes",
        description:
          "Gestion des parties prenantes reliant les personnes de PartyKernel aux comptes commerciaux.",
        intro:
          "Permet aux équipes commerciales d'associer décideurs et interlocuteurs clés aux comptes clients.",
        conceptTitle: "Références Canoniques de Personnes & Communication",
        conceptIntro:
          "L'identité de la personne reste unifiée dans PartyKernel tandis que son rôle commercial est propre au locataire.",
        modelTitle: "Entité CrmContactPartyRef & Règles d'Association",
        modelIntro:
          "Exige un contact principal unique par compte et vérifie l'existence de la personne dans PartyKernel.",
        apiTitle: "Points de Terminaison REST Contacts",
        apiIntro:
          "Gestion complète pour la création, la liaison de comptes et l'accès aux canaux de communication.",
      },
      leads: {
        title: "Acquisition, Qualification & Double Conversion des Prospects",
        description:
          "Collecte multicanale des prospects, contrôle des doublons et options de conversion souples.",
        intro:
          "Les prospects représentent les opportunités initiales provenant de formulaires en ligne ou de prospection directe.",
        intakeTitle: "Validation d'Entrée, Déduplication & Quotas Quotidiens",
        intakeIntro:
          "Vérifications automatiques de collision d'espace, doublons d'adresses et limite de 1 000 prospects par jour.",
        lifecycleTitle: "Cycle de Vie du Prospect & Machine à États",
        lifecycleIntro:
          "Progression déterministe entre les états : Nouveau, En cours, Qualifié, Converti ou Disqualifié.",
        conversionTitle: "Parcours de Double Conversion & Création d'Opportunités Configurable",
        conversionIntro:
          "Un prospect qualifié peut générer un locataire ou une opportunité. La création de contrat peut être automatisée ou manuelle avec verrouillage anti-rétrogradation.",
        apiTitle: "Points de Terminaison REST Prospects",
        apiIntro:
          "Comprend les routes publiques de prise de contact et les routes d'administration sécurisées.",
      },
      opportunities: {
        title: "Cycle de Vie des Opportunités & Vélocité Kanban",
        description:
          "Moteur complet de gestion des ventes, 5 invariantes obligatoires (PD-1 à PD-5) et Kanban accessible.",
        intro:
          "Les opportunités constituent le cœur des ventes de SCRIPE CRM, progressant à travers un cycle commercial configurable.",
        invariantsTitle: "Les 5 Invariantes Strictes du Pipeline (PD-1 à PD-5)",
        invariantsIntro:
          "PD-1 Vérification de partie ; PD-2 Progression par graphe dirigé ; PD-3 Conservation d'état à la réouverture ; PD-4 Résultats de clôture isolés ; PD-5 Moteur multi-devises FX à triple valeur.",
        concurrencyTitle: "Concurrence RowVersion Base64 & Masquage FLS Côté Serveur",
        concurrencyIntro:
          "Évite les écrasements concurrents et masque les montants confidentiels aux profils non autorisés.",
        kanbanTitle: "Architecture du Tableau Kanban Interactif",
        kanbanIntro:
          "Développé avec React + Vite et @core/ui/* avec accessibilité clavier intégrale selon WCAG 2.1 AA et totaux consolidés.",
        apiTitle: "Points de Terminaison REST Opportunités",
        apiIntro:
          "Commandes de changement d'étape, clôtures gagnées/perdues, réouverture et requêtes groupées pour Kanban.",
      },
      pipeline: {
        title: "Studio d'Administration du Pipeline par Défaut",
        description:
          "Gouvernance des étapes dynamiques (1..N), permutation contiguë et contrôles d'accessibilité.",
        intro:
          "Permet aux administrateurs de configurer leur cycle de vente tout en préservant l'intégrité des données.",
        governanceTitle: "Gouvernance & Architecture des Étapes Dynamiques (1..N)",
        governanceIntro:
          "Les pipelines sont totalement dynamiques. Les locataires peuvent démarrer avec 2 étapes simples ou bâtir des processus d'entreprise complexes.",
        rulesTitle: "Ordre de Permutation & Contrôle Préalable à la Proposition",
        rulesIntro:
          "Impose une suite continue de 1 à N et exige une phase d'évaluation avant la soumission de la proposition.",
        apiTitle: "Points de Terminaison REST Configuration Pipeline",
        apiIntro:
          "Routages pour consulter et mettre à jour le pipeline de façon atomique en deux phases sous PostgreSQL.",
      },
      workflowStudio: {
        title: "Studio de Workflow 2D Souverain & Moteur Dynamique",
        description:
          "Canevas interactif de workflow 2D, géométrie d'étape à 8 ports, arêtes SVG orthogonales et découplage des colonnes Kanban.",
        intro:
          "Le Studio de Workflow 2D Souverain permet de concevoir des graphes personnalisés de vente. Les équipes définissent librement des étapes (1..N), des chemins d'avancement et de révision, des règles de validation et un mappage modulaire des colonnes.",
        canvasTitle: "Architecture Graphique 2D & Géométrie à 8 Ports",
        canvasIntro:
          "Conçu sur un canevas vectoriel haute performance, chaque nœud dispose de 8 ports de connexion évitant les collisions de lignes.",
        validatorsTitle: "Portes de Validation de Sortie & Champs Personnalisés",
        validatorsIntro:
          "Avant tout changement d'étape, le moteur évalue des règles strictes : valeur positive, date de clôture, identification du décideur et conformité des champs personnalisés.",
        boardMappingTitle: "Découplage entre Graphe de Flux et Colonnes du Tableau Kanban",
        boardMappingIntro:
          "Le graphe orienté sous-jacent est totalement découplé de la disposition visuelle des colonnes du tableau Kanban.",
        apiTitle: "Points de Terminaison REST du Studio de Workflow",
        apiIntro:
          "Points de terminaison pour enregistrer la géométrie, valider la connectivité et sauvegarder les colonnes de tableau.",
      },
      settings: {
        title: "Gouvernance CRM, Configuration Double Niveau & Moteur FX",
        description:
          "Architecture de configuration double unissant gouvernance d'organisation et préférences utilisateur avec moteur FX à triple valeur.",
        intro:
          "Le moteur de configuration CRM propose un modèle à deux niveaux : les paramètres locataires régissent les politiques d'organisation, tandis que les préférences utilisateur personnalisent l'expérience du commercial.",
        archTitle: "Architecture Double Niveau : Portée Locataire vs Utilisateur",
        archIntro:
          "Séparation nette entre contrôle organisationnel et productivité individuelle, protégée par des habilitations strictes.",
        fxEngineTitle: "Architecture d'Instantané de Taux de Change à Triple Valeur",
        fxEngineIntro:
          "Chaque transaction enregistre le montant original, la conversion en devise de référence et le taux de change exact à l'instant UTC.",
        apiTitle: "Points de Terminaison REST Paramètres & Contrats",
        apiIntro:
          "Interface unifiée pour la récupération combinée, les mutations de gouvernance et les préférences personnelles.",
      },
      activities: {
        title: "Desk d'Exécution Commerciale & Historique des Activités",
        description:
          "Journal chronologique immuable des interactions et délégation de tâches à WorkManagement.",
        intro:
          "Espace intégré pour les commerciaux permettant de consigner appels, réunions, notes et tâches de suivi.",
        archTitle: "Propriété de l'Historique & Invariante D5/B",
        archIntro:
          "CRM conserve la propriété du journal chronologique ; les tâches de suivi sont créées dans WorkManagement via GUID.",
        deskTitle: "Disposition du Desk de Vente & Vue Partagée",
        deskIntro:
          "Interface responsive en deux volets combinant le contexte client et le flux d'activités chronologique.",
        tasksTitle: "Flux de Délégation de Tâches à WorkManagement",
        tasksIntro:
          "Transforme les actions convenues en tâches opérationnelles avec échéances et responsables désignés.",
        apiTitle: "Points de Terminaison REST Activités",
        apiIntro:
          "Points d'accès pour interroger l'historique, enregistrer des interactions et planifier des suivis.",
      },
    },
  },
};
