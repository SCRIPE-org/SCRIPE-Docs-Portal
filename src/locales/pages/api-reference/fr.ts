// FILE-EXCEPTION: file length
/**
 * Docs page locale — FR
 * Auto-generated from monolithic doc locale. Do not edit the generation source.
 */
export const fr = {
  apiReference: {
    overview: {
      title: "Référence de l'API",
      description:
        "Documentation exhaustive de l'API REST : endpoints, exemples de requêtes et de réponses, modèles d'authentification.",
      intro:
        "L'API SCRIPE est une API JSON RESTful complète. À l'exception des terminaux publics, toutes les routes nécessitent un jeton d'authentification Bearer (JWT).",
      baseInfoTitle: "Renseignements de Base",
      authEndpointsTitle: "Endpoints d'Authentification",
      adminEndpointsTitle: "Endpoints de Gestion des Administrateurs",
      userEndpointsTitle: "Gestion des comptes clients",
      roleEndpointsTitle: "Endpoints des Rôles et Permissions",
      tenantEndpointsTitle: "Endpoints de Gestion des Locataires",
      otherEndpointsTitle: "Autres Endpoints Périphériques",
      responseFormatTitle: "Format Standard de l'Enveloppe de Réponse",
      swaggerTip:
        "Pour interagir graphiquement et tester la connectivité à ces API, consultez le visualisateur en direct fourni à l'adresse URL locale /swagger.",
    },
    authApi: {
      title: "API d'Authentification (Console d'Administration)",
      description:
        "L'entrée principale du tableau de bord : gestion de profil, rotation de jetons, MFA et déconnexions.",
      intro:
        "Cette interface gère exclusivement l'accès privilégié des opérateurs internes. Les requêtes s'exécutent sur la racine /api/v1/auth.",
      configTitle: "Configuration de Base",
      loginTitle: "Connexion (Login)",
      loginDesc:
        "Processus d'identification initial. Retourne le jeton d'accès et le jeton de rafraîchissement (refresh token).",
      refreshTitle: "Rafraîchissement des Jetons",
      refreshDesc:
        "Consomme le Refresh Token valide stocké et émet une nouvelle paire cryptographique.",
      logoutTitle: "Déconnexion (Logout)",
      logoutDesc:
        "[AllowAnonymous] Révoque le Refresh Token courant et efface les cookies BrandingSettings ; accepte logoutScope ('app' préserve scr.oidc.session, 'central' la supprime) (204 No Content).",
      tfaTitle: "Authentification à Deux Facteurs (2FA)",
      tfaIntro:
        "Les protocoles TOTP intégrés aux applications d'authentification classiques (Google, Microsoft, Authy).",
      tfaEnableDesc: "Émission du Secret aléatoire codé en URI QR Code pour initialisation.",
      tfaConfirmDesc: "Consolide le réglage initial en validant le premier code entré.",
      tfaVerifyDesc:
        "Finaliser la connexion via mot de passe + code ou jeton à usage unique twoFactorPendingToken.",
      tfaDisableDesc:
        "Désactiver la 2FA avec mot de passe + twoFactorCode (bloqué si Require2FA sans passkey de secours).",
      tfaBackupDesc:
        "Génération de codes imprimables d'urgence et écrasement de la liste de secours précédente.",
      profileTitle: "Gestion de Profil",
      meDesc:
        "Récupération profonde de l'identité, des permissions croisées et du contexte locataire du JWT courant.",
      updateProfileDesc: "Modification des noms et numéros de téléphone.",
      changePasswordDesc:
        "Renouvellement du mot de passe retournant un TokenResponse pivoté (200 OK).",
      uploadAvatarDesc:
        "Stockage asynchrone d'une nouvelle photo de profil (formats JPG/PNG/WEBP, max 2 Mo).",
      removeAvatarDesc: "Retour au profil générique avec les lettres d'initiales automatiques.",
      securityTitle: "Endpoints de Surveillance de Sécurité",
      securityLogDesc:
        "Historique restreint des connexions et des changements majeurs survenus sur le compte personnel de cet administrateur.",
      sessionsDesc:
        "Scan complet des appareils connectés avec l'IP et la date d'activité associées au Refresh Token.",
      revokeSessionDesc:
        "Éjection distante : révoque un jeton actif sur un appareil particulier forçant une reconnexion.",
      securityTip:
        "Ces données sont nettoyées au bout de 90 jours (rétention par défaut de conformité d'audit).",
      discoverWorkspacesDesc:
        "Découvrir tous les espaces de travail et organisations accessibles avec les identifiants.",
      revokeAllSessionsDesc:
        "Révoquer toutes les autres sessions actives par mise sur liste noire des JTI frères tout en préservant la session courante.",
      federationEndpointsTitle: "Fédération Centrale et Relais de Session sur Domaine Personnalisé",
      centralOidcCallbackDesc:
        "[AllowAnonymous] Callback central OIDC sur api.scripe.org consommant ExternalAuthStateTicket et émettant un ExternalAuthHandoffTicket SHA-256 (120s).",
      centralSamlAcsDesc:
        "[AllowAnonymous] Point ACS SAML 2.0 central générant un ExternalAuthHandoffTicket SHA-256 (120s) vers auth.scripe.org ou domaine vérifié.",
      ssoHandoffDesc:
        "[AllowAnonymous] Échange atomique unique d'un ExternalAuthHandoffTicket (auth:ext-handoff-used:{sha256}) contre jetons ou état 2FA/espace.",
      relayEstablishDesc:
        "Micro-relais HMAC Node.js BFF (X-Scripe-Session-Relay-*) établissant la session et posant __Host-scripe_refresh_token.",
      relayRefreshDesc:
        "Micro-relais HMAC Node.js BFF assurant la rotation de __Host-scripe_refresh_token sur domaine personnalisé.",
      relayLogoutDesc:
        "Micro-relais Node.js BFF transmettant logoutScope ('app' ou 'central') et supprimant __Host-scripe_refresh_token.",
      getExternalLoginsDesc:
        "Lister les connexions SSO et fournisseurs d'identité externes liés à ce compte.",
      linkExternalLoginDesc:
        "Initier une liaison fédérée OIDC/SAML protégée par Sudo (/external-logins/link retourne 410 Gone).",
      unlinkExternalLoginDesc: "Dissocier un fournisseur d'authentification externe du compte.",
      requestPasswordResetDesc:
        "Initier la récupération du mot de passe administrateur avec défi temporaire.",
      verifyResetOtpDesc: "Valider le mot de passe à usage unique (OTP) pour la réinitialisation.",
      resetPasswordDesc:
        "Finaliser la réinitialisation via ResetGrantToken ; retourne 204 No Content sans connexion automatique.",
      passwordPolicyDesc:
        "Récupérer la politique anonyme de complexité des mots de passe du locataire.",
      forceChangePasswordDesc:
        "Finaliser la rotation obligatoire du mot de passe (mcp=true) et réémettre TokenResponse.",
    },
    userAuthApi: {
      title: "API d’authentification des comptes clients",
      description:
        "Processus de libre-service (Self-Service) : inscription externe, SSO OAuth, activation de téléphone, et réinitialisations de clés.",
      intro:
        "API spécialisée pour la couche frontale des clients finaux. L'accès à cette API est catégoriquement refusé aux opérateurs administratifs internes.",
      configTitle: "Configuration de Base",
      registerTitle: "Inscription (Registration)",
      registerDesc:
        "Création autonome d'un nouvel utilisateur rattaché au locataire de la plateforme.",
      loginTitle: "Connexion",
      loginDesc: "Retourne les clés JWT cloisonnées aux rôles clients.",
      externalTitle: "Authentification via Tiers (OAuth)",
      externalIntro: "Prend en charge les jetons d'identité de fournisseurs extérieurs.",
      externalLoginDesc:
        "Mappage ou création automatique de compte via la validation SSL d'un jeton externe social.",
      verificationTitle: "Vérification E-Mail et Téléphone (OTP)",
      verifyEmailDesc:
        "Validation définitive d'une adresse de contact à l'aide du code à 6 chiffres.",
      verifyPhoneDesc: "Procédé de validation via un appel d'API SMS externe.",
      sendVerificationDesc: "Déclenche l'envoi de l'OTP. Sévèrement protégé par le Rate Limiting.",
      passwordResetTitle: "Processus de Réinitialisation des Mots de Passe",
      forgotPasswordDesc:
        "Le système renvoie systématiquement un HTTP 200 Succès pour éviter la révélation et l'énumération par des attaquants.",
      resetPasswordDesc:
        "Action finale qui clôture l'OTP émis et le remplace par un nouveau condensé BCrypt.",
      tokenTitle: "Gestion des Accès",
      refreshDesc: "Appel de rotation silencieuse invisible pour le client Web.",
      logoutDesc:
        "[AllowAnonymous] Révoque le Refresh Token courant et purge les cookies ; logoutScope ('app' préserve scr.oidc.session, 'central' l'efface) (204 No Content).",
      tfaTitle: "2FA Utilisateur Final",
      tfaEnableDesc: "QR générateur de la graine secrète du client.",
      tfaConfirmDesc: "Émission des jetons de récupération hors-ligne.",
      tfaVerifyDesc:
        "Finaliser la connexion via mot de passe + code ou jeton à usage unique twoFactorPendingToken.",
      tfaDisableDesc:
        "Désactiver la 2FA avec mot de passe actuel + twoFactorCode (bloqué si Require2FA sans passkey).",
      tfaBackupDesc: "Générer une nouvelle carte de secours imprimable.",
      profileTitle: "Opérations de Profil Utilisateur",
      meDesc: "Récupération des métadonnées liées à son identité de domaine public.",
      updateProfileDesc: "Modification des champs signalétiques mineurs.",
      changePasswordDesc:
        "Renouvellement du mot de passe retournant un TokenResponse pivoté en place (200 OK).",
      passwordPolicyDesc:
        "Consulter la politique de complexité des mots de passe du locataire sans authentification.",
      forceChangePasswordDesc:
        "Finaliser le changement obligatoire de mot de passe (mcp=true) et réémettre TokenResponse.",
      summaryTitle: "Résumé des Interfaces de Sécurité",
      diffNote:
        "Les comptes clients utilisent /api/v1/auth/customer-account/* et les administrateurs /api/v1/auth/user/*. Les jetons clients exigent principal_type=customer_account. Si cet attribut manque, reconnectez-vous.",
      loginProviderDesc:
        "Initier le parcours d'authentification SSO ou OAuth2 avec un fournisseur externe.",
      sendEmailVerificationDesc:
        "Envoyer un jeton de vérification à l'adresse email principale de l'utilisateur.",
      sendPhoneVerificationDesc:
        "Envoyer un code OTP de vérification par SMS au numéro de mobile renseigné.",
      getExternalLoginsDesc:
        "Lister l'ensemble des services de connexion externes liés à cet utilisateur.",
      linkExternalLoginDesc:
        "Endpoint direct /external-logins/link supprimé (410 Gone) ; connectez-vous via le fournisseur fédéré.",
      unlinkExternalLoginDesc: "Supprimer une liaison d'identité externe du compte utilisateur.",
    },
    adminApi: {
      title: "API de Gestion des Administrateurs",
      description:
        "Système de contrôle du personnel : création, opérations massives (bulk), droits d'usurpation (impersonation).",
      intro:
        "Ces requêtes sont limitées aux utilisateurs dotés de privilèges supérieurs d'affectation des ressources au sein d'un locataire (Tenant).",
      crudTitle: "Endpoints CRUD Administrateur",
      listDesc:
        "Moteur de pagination, tri multi-colonnes et filtres granulaires sur la base des administrateurs internes.",
      getByIdDesc: "Analyse profonde de la fiche de registre d'un profil.",
      createDesc:
        "Création d'une nouvelle identité avec intégration d'un Rôle et d'une dépendance hiérarchique au locataire cible.",
      updateDesc: "Mise à jour des champs autorisés.",
      deleteDesc:
        "Suppression asynchrone (soft-delete) transférant le dossier vers la corbeille de recyclage.",
      actionsTitle: "Actions Instantanées sur les Comptes",
      activateDesc: "Rallume la permission de génération d'accès (IsActive = vrai).",
      deactivateDesc:
        "Coupe brutalement l'autorisation de renouvellement des accès sans détruire le profil.",
      blockDesc:
        "Sceau de sécurité : applique un verrou infranchissable (Bloqué Manuellement) sur un compte jugé suspect.",
      unblockDesc: "Opération de libération à discrétion d'un SuperAdmin.",
      unlockDesc:
        "Révocation du chronomètre de verrouillage automatique après de trop nombreuses tentatives de piratage du mot de passe.",
      resetPasswordDesc:
        "Forçage asymétrique de mot de passe envoyant un courriel temporaire, et coupant la clé existante de l'utilisateur visé.",
      bulkTitle: "Armes à Déploiement Massif (Opérations Bulk)",
      bulkIntro:
        "Envoie un tableau d'instructions et gère les mises à jour en une seule transaction monolithique sur la base de données SQL.",
      bulkActivateDesc: "Activation groupée des cibles fournies.",
      bulkDeactivateDesc: "Arrêt groupé des cibles fournies.",
      bulkDeleteDesc: "Passage collectif à la corbeille de recyclage.",
      bulkDeleteAllDesc:
        "Filtrage et anéantissement global basé sur une requête avec des exceptions d'ID (ExcludeIds) pour éviter de toucher certains administrateurs.",
      impersonationTitle: "Télescopage et Usurpation d'Identité (Impersonation)",
      impersonateDesc:
        "Actionne la matrice : réécrit un JWT temporaire pour observer le système complet à travers les yeux (rôles) d'un opérateur de niveau inférieur.",
      stopImpersonateDesc:
        "Coupe l'identité de substitution pour revenir à l'identité originelle du SuperAdmin.",
      transferDesc:
        "Passation absolue des pouvoirs : transfert des attributs intouchables du Propriétaire vers une nouvelle entité élue (Non réversible sans l'aval de cette nouvelle entité).",
      protectDesc:
        "Basculer la balise IsProtected empêchant l'élimination ou le verrouillage dudit compte de façon native par la base de données.",
      impersonationWarning:
        "Requiert SuperAdmin et X-Sudo-Token ; chaque action consigne les deux identités, échoue en mode fermé en cas de révocation et expire au plafond strict non prolongeable de 8 heures.",
      queryParamsTitle: "Opérations de Chaînes de Requêtes Avancées (Query Params)",
    },
    tenantApi: {
      title: "API de Gestion des Locataires (Multi-Tenancy)",
      description:
        "Endpoints pour isoler, créer, étager, limiter les quotas et brasser la hiérarchie commerciale de l'application.",
      intro:
        "La fondation du Monolithe : SCRIPE traite les entreprises et les branches départementales en tant que locataires (Tenants).",
      crudTitle: "CRUD du Locataire Central",
      listDesc:
        "Exécution de requêtes par l'Administrateur actuel limitées à son niveau de visionnage des locataires enfants et de la racine.",
      getByIdDesc: "Extraction complète comprenant les statistiques des composants liés.",
      createDesc:
        "Inaugure un conteneur enfant (sous-branche) lié au locataire exécutant la commande.",
      updateDesc:
        "Modificatifs des slugs de routage et variables générales de l'instance d'entreprise.",
      deleteDesc:
        "L'option nucléaire de la base de données : arrête et bascule l'entier du locataire et tous ses utilisateurs et droits associés en mode Soft-Delete global.",
      hierarchyTitle: "Métriques et Arbres Hiérarchiques",
      hierarchyIntro:
        "Le système n'est pas plat. Il maintient une trace en profondeur des parents et petits-enfants (Niveaux / Profondeurs).",
      hierarchyDesc:
        "Traduit la base SQL à l'algorithme d'arbre hiérarchique imbriqué au format JSON.",
      childrenDesc: "Descend à la première rangée sous l'ID sélectionné.",
      myChildrenDesc:
        "Actionne une requête basée sur le contexte d'isolation du JWT (les enfants appartenant à MON locataire courant).",
      statsDesc:
        "Appels Count() asynchrones rapides sur les tables de métriques de consommation de stockage, et quotas d'administrateurs.",
      adminsDesc: "Dérivation des employés isolés par la balise du locataire cible.",
      rolesDesc: "Extrait le système RBAC circonscrit au niveau de l'entreprise cible.",
      permissionsDesc:
        "Vérifie les droits que la plateforme a bien voulu transmettre à cette entreprise.",
      settingsTitle: "Configurations et Réglages du Locataire",
      getSettingsDesc:
        "Objet massif contenant les tableaux de quotas (-1 valant ressource illimitée), l'esthétique et l'audit.",
      updateSettingsDesc:
        "Pousse les réglages de gestion d'état sur le moteur (ex : refuser que les locataires invitent des utilisateurs, obliger des mots de passe plus complexes).",
      mySettingsDesc: "Équivalent orienté vers le locataire personnel de l'Administrateur.",
      uploadLogoDesc:
        "Génère et rogne l'emblème de la marque (White label), mis à disposition par la suite par l'API FileSystem public de la plateforme.",
      settingsNote:
        "Les réglages du locataire sont un mécanisme asymétrique. Un parent peut forcer des conditions que le locataire enfant ne peut écraser, formant une cascade d'obéissance des règles de sécurité.",
      myTenantAndChildrenDesc:
        "Récupérer le locataire actuel et tous ses sous-locataires immédiats avec hiérarchie.",
      descendantCountDesc:
        "Obtenir le nombre total de tous les espaces locataires descendants dans l'arborescence.",
      creationPermissionsDesc:
        "Vérifier les droits administratifs de création de sous-locataires et d'allocation de quotas.",
      permissionsGroupedDesc:
        "Récupérer l'ensemble des permissions groupées par module fonctionnel pour l'attribution de rôles.",
      updatePermissionsDesc:
        "Mettre à jour les délégations de permissions et politiques de fonctionnalités du locataire.",
      getDomainsDesc:
        "Lister tous les noms de domaine personnalisés et jetons de vérification du locataire.",
      addDomainDesc:
        "Enregistrer un nouveau domaine personnalisé pour marque blanche avec jeton de défi DNS.",
      removeDomainDesc:
        "Supprimer une configuration de domaine personnalisé du routage du locataire.",
      setPrimaryDomainDesc:
        "Désigner un domaine vérifié comme hôte principal pour les communications.",
      verifyDomainDesc:
        "Déclencher la vérification asynchrone des enregistrements DNS TXT/CNAME de propriété.",
    },
    rolePermissionApi: {
      title: "API de Rôles et Permissions (Cœur RBAC)",
      description:
        "Ingénierie des Profils Métiers (Roles), remplacement destructif de JSONs de permission et isolation fine des champs de base de données.",
      intro:
        "Dans SCRIPE, les humains n'ont pas de droits ; ils n'ont que des Rôles, lesquels sont détenteurs d'une copie paramétrée et restreinte des clés du système de l'entreprise.",
      rolesCrudTitle: "Endpoints CRUD du Rôle",
      listRolesDesc:
        "Exploration des Rôles et affichage analytique du nombre de personnes assujetties à chacun d'entre eux.",
      getRoleDesc:
        "Extraction de l'entité globale, comprenant les autorisations RBAC ainsi que les matrices de visibilité du Menu de Barre Latérale du Frontend.",
      createRoleDesc: "Matérialise le Rôle.",
      updateRoleDesc:
        "Modificatifs de description et paramétrages des drapeaux d'accès au menu principal.",
      deleteRoleDesc:
        "Empêche la suppression catastrophique si au moins un profil Administrateur repose encore sur cette structure (Erreur de clé relationnelle).",
      cloneRoleDesc:
        "L'option rapide de création. Copie 100% de la matrice des droits sous une nouvelle identité pour créer un poste hiérarchiquement dérivé (ex : Admin HR vs Assistant HR).",
      assignTitle: "Attribution de Compétences (Assignation)",
      assignPermDesc:
        "Bomba Nuke & Pave (Remplacement destructif absolu) ! Cette commande écrase tous les réglages passés pour resynchroniser avec l'état voulu, incluant les Restrictions de Champs JSON associées à chaque droit.",
      getPermDesc:
        "Retourne les clés physiques activées pour ce Rôle, prêtes à être décodées sur les cases à cocher du Frontend.",
      syncScopesDesc:
        "Les contrôles transfrontaliers (Scoping) exigent parfois des rafraîchissements dynamiques afin que la structure de l'arbre père redescende vers les Rôles de l'enfant.",
      tenantScopedTitle: "Conteneurisation Multi-locataire du RBAC",
      tenantScopedIntro:
        "Rend mathématiquement impossible pour une sous-branche d'une compagnie de se doter par elle-même de pouvoirs administratifs que la branche maître ne lui a pas concédés explicitement.",
      myTenantRolesDesc: "Exploration autorisée locale.",
      availablePermDesc:
        "Le vivier (Pool) total de compétences mis à la disposition du créateur du Rôle dans ce locataire particulier.",
      permissionsTitle: "Le Catalogue Immuable des Permissions (Lecture Seule)",
      permissionsIntro:
        "Les permissions (Actions) ne peuvent pas être ajoutées au runtime via la base de données. Elles sont compilées en dur sur le code source de l'API via les attributs C# et ensemencées (Seeded) de manière autoritaire par la réflexion au démarrage de l'infrastructure.",
      listPermissionsDesc: "Lecture de l'index complet de permissions connues du moteur C#.",
      myPermissionsDesc: "L'intersection des permissions de l'utilisateur.",
      getPermByIdDesc: "Extraction détaillée.",
      categoriesDesc:
        "Formate les clés de permissions regroupées par Famille Logicielle (ex: 'users', 'roles', 'settings') pour peupler le visuel modulaire du Frontend UI.",
      availableForTenantDesc:
        "Rendu de sécurité lors du montage/édition parent-enfant de capacités par l'entité SuperAdmin.",
      seededNote:
        "L'architecture rejette les créations/suppressions virtuelles. L'unique façon de rayer un droit du système est que les ingénieurs retirent ledit attribut du code Backend C# source et redéploient la solution sur le serveur de production.",
    },
    userGroupsApi: {
      title: "API de Groupes d'Utilisateurs (User Groups)",
      description:
        "Silos de gestion des effectifs pour opérer un RBAC asymétrique en lot (Bulk) sur des centaines d'administrateurs simultanément.",
      intro:
        "Alternative massive à l'administration individuelle : lorsqu'un département obtient de nouvelles prérogatives, mettez à jour la définition du groupe pour que 300 utilisateurs soient autorisés immédiatement lors de leur prochaine actualisation de jeton.",
      crudTitle: "CRUD du Groupe d'Utilisateur",
      listGroupsDesc: "Récupération avec filtres et délimitation de base de données.",
      myTenantGroupsDesc:
        "Points finaux hyper optimisés renvoyant une charge minimale d'objets pour instancier rapidement les listes de sélection Frontend.",
      getGroupDesc:
        "Fouille profonde et agrégation (Include) de tous les Administrateurs connectés (Membres), les Rôles (Roles) et les Restrictions au format JSON en base de données.",
      groupsByTenantDesc:
        "Vue omnisciente pour le SuperAdmin voulant isoler et espionner comment une autre compagnie du système opère sa hiérarchie de groupes.",
      createGroupDesc:
        "Injection de registre qui protège également des vecteurs d'attaque : si vous injectez de faux RoleIds extérieurs à votre propre Inquilino, le parseur validera et déclenchera une faille d'isolation avant d'écrire en DB.",
      createGroupMyTenantDesc:
        "Injection rapide ne nécessitant aucun passage du paramètre de l'identifiant du locataire, géré silencieusement via le middleware JWT de la requête contextuelle.",
      updateGroupDesc:
        "Opération destructive qui non seulement change le titre ou la description du groupe, mais force la synchronisation (Nuke and Pave) de l'array de rôles en un seul appel REST.",
      deleteGroupDesc:
        "Appel de fin de vie. Le logiciel bascule la balise, mais surtout brise les liaisons de dépendance et orphelinise gracieusement les administrateurs pour qu'ils ne soient pas bloqués ni détruits.",
      groupMembersTitle: "Acheminement et Connexion des Profils (Membres)",
      groupMembersIntro:
        "Liaisons (Junction tables) pour attacher l'opérateur physique à l'infrastructure logique du Groupe.",
      addMembersDesc:
        "L'action d'association qui accepte un array et fonctionne silencieusement (Idempotence) si un ID se trouve déjà présent pour s'affranchir des erreurs bloquantes d'insertion (Duplicate Key Exception).",
      removeMemberDesc:
        "Efface le pont de liaison ; l'opérateur conserve tout ce qui lui a été donné en son nom propre mais perd tous ses privilèges tirés du groupe.",
      groupRolesRestrictionsTitle: "Les Matrices de Pouvoir du Groupe d'Utilisateur",
      groupRolesRestrictionsIntro:
        "La gestion centrale de l'ingénierie des restrictions, qui dicte ce qui va être imposé ou caché à tout le monde lors du calcul UNION de connexion.",
      setGroupRolesDesc:
        "Synchronisation Nuke-and-Pave exclusive à la table de jointure des Rôles de Groupe, recréant l'état voulu par l'administrateur en une opération SQL en lot isolée.",
      setGroupRestrictionsDesc:
        "Mise à jour Nuke-and-Pave des colonnes JSON des limitations de champs (ex : cacher le mot de passe aux RH), répliquant les règles de manière implacable au conteneur groupe.",
      bulkCascadeTitle: "Armement Lourd (Masse & Actions en Cascade)",
      bulkCascadeIntro:
        "Commandes destinées à paralyser, réactiver ou éliminer simultanément de multiples groupes entiers et leurs opérateurs sous-jacents de la plateforme de production en un clic.",
      bulkActivateDesc:
        "Remise en service d'un tableau ou liste de Groupes. L'option de Cascade peut éveiller de nouveau tous les administrateurs y appartenant de manière exclusive.",
      bulkDeactivateDesc:
        "Verrouillage absolu. Plonge dans l'obscurité l'entièreté d'un département ou liste de Groupes. Cascade coupe l'accès physique à la plateforme via le booléen des Administrateurs concernés.",
      bulkDeleteDesc:
        "Hécatombe de bases de données gérée en Soft Delete. L'ordre raye de la carte les groupes donnés avec la possibilité que la Cascade réduise aussi en suppression logique chaque opérateur lié.",
      bulkActivateAllDesc:
        "Activer en masse tous les groupes d'utilisateurs correspondant aux critères de filtrage spécifiés (prend en charge cascadeUsers).",
      bulkDeactivateAllDesc:
        "Désactiver en masse tous les groupes d'utilisateurs correspondant aux critères de filtrage spécifiés (prend en charge cascadeUsers).",
      bulkDeleteAllDesc:
        "Supprimer en masse (soft-delete) tous les groupes d'utilisateurs correspondant aux critères de filtrage spécifiés (prend en charge cascadeUsers).",
      cascadeWarningNode:
        "Alerte Automatisée d'Exclusion : le pare-feu du script de Cascade détectera tout membre détenant la balise de Protect System Owner et la contournera pour éviter d'effacer le propriétaire légitime de l'entreprise lors d'un massacre massif de base de données.",
    },
    webhookEmailApi: {
      title: "API de Webhooks et de Messagerie Asynchrone",
      description:
        "Le cblage sortant de l'application vers les CRM, passerelles SMS et boîtes e-mail via des événements d'observabilité système.",
      intro:
        "Ce compartiment assure que SCRIPE ne se fatigue pas de requêtes lentes, en externalisant tout le réseau distant sur les processus (Workers) en tche de fond Hangfire.",
      webhooksTitle: "Points de Terminaison Webhook",
      webhooksIntro:
        "SCRIPE envoie des requêtes HTTP POST signées vers des endpoints HTTPS vérifiés contre les attaques SSRF par HMAC-SHA256 sur « {X-Webhook-Timestamp}.{rawBody} » dans X-Webhook-Signature. Utilisez les événements sélectionnés tels que customer_account.created, customer_account.updated, customer_account.deleted, customer_account.blocked, customer_account.unblocked et customer_account.invited, ou activez subscribeAllEvents (sans joker « * ») avec jusqu'à 10 tags ASCII.",
      listWebhooksDesc:
        "Liste les abonnements Webhook du périmètre courant (filtre ?environment optionnel ; métadonnées uniquement avec sentinelle fixe masquée).",
      getWebhookDesc:
        "Récupère un abonnement avec timeoutSeconds (1–60), retryBackoffStrategy (Exponential|Linear|Fixed), initialRetryDelaySeconds (1–300), maxRetryDelaySeconds (10–86400), deadLetterEnabled, tags et alertes (secret masqué).",
      createWebhookDesc:
        "Crée un abonnement Webhook (environment immuable Production|Staging|Development, subscribeAllEvents, tags, politique de backoff et alertes ; le serveur génère le secret HMAC-SHA256 préfixé sc_whsec_ + 64 caractères hexadécimaux, rétrocompatible avec les secrets hex à 64 caractères, et le renvoie une seule fois dans 201 Created).",
      updateWebhookDesc:
        "Met à jour l'URL HTTPS, les événements ou subscribeAllEvents, retryBackoffStrategy, timeoutSeconds, deadLetterEnabled, tags ou alertes (environment est immuable ; les valeurs invalides sont rejetées).",
      deleteWebhookDesc:
        "Destruction de la passerelle de communication événementielle (Event Dispatcher).",
      testWebhookDesc:
        "Envoie un ping webhook.test par défaut ou une charge d'exemple { eventType } enregistrée dans IWebhookEventRegistry (422 Webhook.InvalidEventType si inconnu).",
      rotateSecretDesc:
        "Fait tourner le secret HMAC-SHA256 avec période de grâce de 24h en double signature (nouveau secret renvoyé une seule fois).",
      webhookEventsDesc:
        "Liste le catalogue d'événements pris en charge avec modèles samplePayloadJson.",
      webhookSummaryDesc:
        "Récupère les indicateurs du centre de commande (?days=30, max 90 ; inclut p95LatencyMs, totalEventSubscriptions et deltas ; alias /dashboard-summary).",
      recentDeliveriesDesc:
        "Liste les livraisons récentes multi-endpoints (?status=all|failed|retrying&limit=20, max 100 ; hôte uniquement sans en-têtes ni charges utiles, avec statut Failed si deadLetterEnabled vaut false).",
      webhookAuditDesc:
        "Liste la chronologie d'audit expurgée (?limit=20, max 100 ; omet anciennes/nouvelles valeurs, secrets, e-mails, identifiants utilisateur et user-agents).",
      webhookLogsDesc:
        "Récupère les journaux paginés d'un abonnement (filtre ?isSuccess pris en charge).",
      ownerOptionsDesc:
        "Liste les responsables opérationnels sans données PII (UserId, DisplayName, Initials sans e-mail ; exige webhooks.view et webhooks.create ou webhooks.update).",
      emailTitle: "Le Hub Central d'E-mail",
      emailIntro:
        "Plateforme robuste intégrée au serveur avec rétentions, annulations programmées, sondages d'échec d'envoi et file d'attente (Queue) robuste.",
      listEmailsDesc:
        "Exploration des journaux : renvoie les rapports et compte-rendu SMTP (ex: Erreurs 500, Adresses Introuvables, Blocage Anti-Spam). Autorisation requise emails.view.",
      sendEmailDesc:
        "Envoyez un e-mail avec recipientType défini sur User, CustomerAccount ou Custom. Autorisation requise emails.create.",
      sendBulkDesc:
        "Envoyez le même objet et le même contenu aux adresses de recipientEmails. Autorisation requise emails.create.",
      cancelEmailDesc:
        "Mécanisme de sauvetage qui peut attraper et anéantir un job e-mail encore en file d'attente (Pending) de la base de données avant sa phase de tir (Dispatch). Autorisation requise emails.create.",
      resendEmailDesc:
        "Commande de forçage qui attrape le rapport de crash et réintroduit l'envoi vers le moteur SMTP de façon impérative. Autorisation requise emails.create.",
      emailStatsDesc:
        "Exploitation du log : crée des statistiques mathématiques (Échecs, Réussites, Taux d'Attente). Autorisation requise emails.view.",
      searchRecipientsDesc:
        "Recherchez les administrateurs par identifiant avec au moins deux caractères. Dix résultats maximum. Autorisation requise emails.view.",
      templatesTitle: "Éditeur Logique de Gabarit (Scriban Templates)",
      templatesIntro:
        "Fini les chaînes de caractères brutes d'e-mails : conception de textes ou HTML structurés dotés du moteur de rendu Liquid / Scriban (variables, boucles intégrées de remplacement).",
      listTemplatesDesc: "Recueil central des gabarits du logiciel.",
      getTemplateDesc: "Ouvrir les codes et variables sources.",
      createTemplateDesc:
        "Saisie d'un nouveau code formel ou d'un rendu brut pour les avertissements d'applications.",
      updateTemplateDesc: "Modification orthographique, textuelle et codage HTML du corps (Body).",
      deleteTemplateDesc: "Retrait et nettoyage.",
      previewTemplateDesc:
        "Mécanisme de sécurité visuelle où l'API génère un modèle falsifié en remplaçant la variable de l'utilisateur par de faux noms afin de vous permettre de visualiser le rendu visuel exact du modèle en mode web Frontend.",
      renderTemplateDesc:
        "Machine d'export qui transforme la chaîne Scriban en sortie HTML absolue et pure et qui dissocie automatiquement la version Fallback texte brut pour la conformité e-mail antispam.",
      notificationsTitle: "Hub de Notifications In-App (Socket Push)",
      listNotificationsDesc:
        "Historique et paginations des messages non gérés du panneau supérieur déroulant (Drawer).",
      unreadCountDesc:
        "Endpoint rapide qui renvoie le simple nombre atomique (Integer) pour peindre le point rouge (Badge) sur la clochette d'interface utilisateur en moins d'une fraction de seconde.",
      markReadDesc: "Évite l'entassement des messages d'alerte avec une mise à jour d'état de vue.",
      markAllReadDesc:
        "Opération destructive qui transforme l'ensemble du compteur à zéro (0) d'une seule rafale SQL sans avoir à renvoyer chaque identifiant de message depuis l'UI React.",
      deleteNotifDesc: "Annihilation pure du message depuis le visuel de la table SQL.",
      searchTargetsDesc:
        "Recherche sur les UID de tous les administrateurs / employés / contacts pour permettre le tir de notifications personnalisées à une entité externe ou distante de votre compagnie.",
      signalrTip:
        "Les requêtes de type 'Notification' n'attendent pas la fin de la demande : elles sont diffusées sur le flux asynchrone WebSocket (SignalR). Par conséquent, si le bénéficiaire a sa fenêtre Web ouverte, l'alerte surgit organiquement sans devoir exécuter des rafraîchissements continus de pages (Polling).",
    },
    systemApi: {
      title: "API du Système, Entorno, Santé et Fichiers",
      description:
        "Le centre d'analyse du tableau de bord (Dashboard), les configurations globales matérielles, la barre de navigation logicielle et la poubelle à restauration temporelle.",
      intro:
        "Regroupe tout ce qui touche à l'essence de la machinerie et au squelette sur lequel s'exécutent les fonctions de métiers.",
      dashboardTitle: "Analytique et Graphiques Décisionnels (Dashboard)",
      dashboardIntro:
        "Toutes les informations envoyées au Dashboard sont filtrées nativement par l'API pour qu'aucun administrateur de l'entreprise Enfant ne reçoive par mégarde les statistiques de ses voisins du logiciel.",
      summaryDesc:
        "KPI (Indicateurs clés de performance) globaux condensés. Fournit des comptages bruts (Admins / Utilisation / Stockages) en un seul objet condensé.",
      loginActivityDesc:
        "Fournit une série chronologique (Time series) pour peupler les bibliothèques graphiques des historiques de trafic / connexions échouées vs réussies.",
      recentChangesDesc:
        "Flux RSS dynamique (Activity Feed) des activités de mutations détectées par l'audit, afin que le dirigeant consulte le dynamisme de la plateforme dès la connexion.",
      eventDistDesc:
        "Classification mathématique pure formatée pour être injectée dans des contrôles graphiques en secteur ou camemberts (Pie / Doughnut Chart).",
      securityEventsDesc:
        "Journal d'alertes restreint : montre le haut du tableau concernant les actions rouges d'attaques à la force brute, des mots de passe compromis et des verrouillages brutaux.",
      blockedIpsDesc:
        "Classement (Top N) des adresses réseaux cibles repoussées par la fonction intégrée du limiteur de requêtes système (Rate Limiting HTTP).",
      dashboardExportTitle: "Rapports Formels de l'Entreprise (Export)",
      exportOverviewDesc:
        "L'API crée sur son serveur le fichier (PDF, Excel, CSV) correspondant aux KPIs de l'écran avec une typographie formelle de direction.",
      exportAnalyticsDesc:
        "Rapport chiffré des détails analytiques, y compris la conversion d'images et tableaux des flux temporels (PDFs visuels).",
      exportSecurityDesc:
        "Émission formelle du registre d'attaques orientée pour les auditeurs cyber de conformité légale (Blue Teams).",
      menuTitle: "Contrôleur Dynamique de Barre de Navigation (Menus)",
      listMenusDesc:
        "Exploration complète de l'arborescence (référence circulaire Parents/Enfants) des menus.",
      myMenuDesc:
        "Requête exclusive (la plus utilisée par Next JS) : récupère uniquement la partie du squelette de navigation à laquelle mon JWT me donne accès (masquage par Permission et Rôle des URLs du panneau de gauche).",
      roleVisibilityDesc:
        "Endpoint d'interconnexion liant tel Menu spécifique à l'affichage pour tel ou tel Rôle de travail (Visibilité).",
      recycleBinTitle: "Garde-Fou Global : La Corbeille de Recyclage",
      listDeletedDesc:
        "Ajuste les requêtes EF Core à ignorer les filtres SQL pour fouiller dans les couches masquées (Tombstones/Ghosts) de la base de données qui détiennent la marque d'un effacement.",
      restoreDesc:
        "Processus magique révoquant le drapeau d'effacement en ramassant le nœud complet pour le relancer dans la zone visuelle sans laisser de séquelles.",
      purgeDesc:
        "Opération nucléaire : DELETE absolu au niveau de la table. Irréversible même pour le technicien de base de données, servant essentiellement à se plier aux obligations légales du respect du droit à l'effacement définitif.",
      filesTitle: "API Fichiers : Uploader et Servir les Ressources",
      uploadDesc:
        "Traitement des requêtes POST de type Mutlipart/form-data. Intercepte le fichier, le vérifie, le redirige au sous-réseau (S3 Bucket / Azure / Local) et émet la nouvelle route externe et sécurisée au client frontal.",
      downloadDesc:
        "Terminal d'expédition sécurisée téléchargeable ou de flux (Streaming) par ID vérifiable.",
      deleteFileDesc:
        "Purger un fichier de la table SQL ainsi que l'interpellation du prestataire Cloud de le radier des disques durs à distance.",
      settingsTitle: "Configurateurs de Variables Globales Applicatives",
      getSettingsDesc:
        "Le méga-document central lu à l'allumage comprenant tous les choix techniques du système (Fournisseurs de courriels, options multi-tenants générales, seuils, clés).",
      updateSettingsDesc:
        "Mise à jour transactionnelle du fichier d'application de base poussée en live sans nécessiter le redémarrage (Reboot) du Service / IIS Container.",
      resetSettingsDesc:
        "Recharge le fichier de paramètres depuis le code source originel pur pour annuler un dysfonctionnement humain fatal.",
      readinessDesc:
        "Probe (Sonde) Endpoint pour conteneurs Docker/Kubernetes de type /health/ready : effectue un Ping asynchrone profond à la base Redis, à Hangfire et la BD relationnelle. Si le cluster répond un 200 OK, la plateforme signale aux répartiteurs (Load Balancers) d'orchestration que les requêtes peuvent passer.",
      healthTitle: "Sondes de Diagnostic et Santé du Système",
      healthCheckDesc:
        "Sonde de disponibilité du service renvoyant l'état opérationnel et l'horodatage.",
    },
  },
};
