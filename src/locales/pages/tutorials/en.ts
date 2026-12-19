/**
 * Docs page locale — EN
 * Tutorials & Developer Master Class Documentation
 */
export const en = {
  tutorials: {
    crossModContracts: {
      title: "Master Class: Cross-Module Contracts & AstraFlow Events",
      description:
        "Autonomous microservice architecture: Decoupling modules with logical GUIDs, transactional outbox messages, and idempotent event consumers.",
      intro:
        "Physical foreign keys across modular monolith boundaries destroy autonomy and prevent future microservice extraction. In this masterclass, you will learn how to connect autonomous modules using logical GUID references, publish transactional domain events into AstraFlow's outbox table, and build idempotent consumers.",
    },
    dbCryptoMig: {
      title: "Master Class: Multi-DB Migrations & Envelope Encryption",
      description:
        "Architectural guide: Managing multi-database migrations across PostgreSQL, SQL Server, and Oracle with field-level envelope encryption.",
      intro:
        "Enterprise sports platforms require military-grade cryptographic protection for payment credentials and personal athlete telemetry. In this tutorial, you will master SCRIPE's multi-database provider architecture and implement field-level envelope encryption (DEK/KEK) with zero-downtime keyring rotation.",
    },
    foundationsGroup: {
      title: "Foundational Guides",
    },
    masterClassGroup: {
      title: "Developer Tools Master Class",
    },
    masterModuleGen: {
      title: "Master Class: End-to-End Module Generation",
      description:
        "Step-by-step masterclass: Building a production-ready Invoicing module with CQRS handlers, multi-DB migrations, and React + Vite MVVM frontend in 15 minutes.",
      intro:
        "In this comprehensive masterclass, you will build a complete, production-grade Invoicing capability for the SCRIPE sports operations platform. Following strict DDD and Clean Architecture guidelines, you will scaffold the backend project stack, add domain entities, configure multi-database migrations, wire AstraFlow domain events, implement React + Vite MVVM submodules, and pass the universal verification gate.",
    },
    qualityGate: {
      title: "Master Class: Universal 5-Stage Verification Gate",
      description:
        "Zero-defect engineering: Enforcing the ironclad verification battery spanning lint, format, backend compilation, frontend build, and 7-language parity.",
      intro:
        "In SCRIPE's enterprise delivery lifecycle, no pull request may merge without passing the Universal Verification Gate. In this tutorial, you will walk through the 5 stages of the gate: linting with Oxlint, Prettier formatting checks, .NET 9 compilation with zero warnings, Vite builds, and deep 7-language localization parity auditing.",
    },
    studioSchemaCanvas: {
      title: "Master Class: Visual Relational Modeling on Studio Canvas",
      description:
        "Mastering complex schema design: Visualizing 1:1, 1:N, and N:N relations, 4-sided port routing, Crow's foot notation, and soft-delete indexes.",
      intro:
        "Visualizing entity relationships eliminates cognitive overhead and prevents cyclic dependency bugs. In this hands-on tutorial, you will design a multi-tiered Tournament Management System featuring Tournaments, Teams, Matches, and ScoreSheets on the SCRIPE Studio Relations Canvas.",
    },
    userJourneysGroup: {
      title: "User Journey Scenarios",
    },
    addModule: {
      title: "Frontend Module Slices & MVVM",
      description:
        "Step-by-step master class on scaffolding, structuring, and integrating frontend sub-modules using Clean Architecture and MVVM patterns.",
      intro:
        "Complete developer guide for creating robust, maintainable frontend sub-modules in SCRIPE, following strict Layer boundaries and MVVM state flows.",
      prerequisitesTitle: "Prerequisites",
      stepsTitle: "Step-by-Step Implementation Guide",
      structureTitle: "Step 1: Directory Structure & File Hierarchy",
      entityTitle: "Step 2: Domain Entity & Contracts",
      repoTitle: "Step 3: Service, Mapper & Repository Layer",
      viewModelTitle: "Step 4: ViewModel Hook & State Logic",
      viewTitle: "Step 5: Presentation View & UI Components",
      diTitle: "Step 6: Dependency Injection Container Registration",
      routeTitle: "Step 7: TanStack Router Page Binding",
      checklist:
        "Ensure all files are typed, strict linting passes, and zero circular dependencies are introduced before committing.",
      step1Title: "Step 1: Scaffolding Directory Structure",
      step1Desc:
        "Organize your sub-module into domain, data, and presentation folders under src/modules/{module-name}/{sub-module}/.",
      step2Title: "Step 2: Defining Domain Entity & Contracts",
      step2Desc:
        "Create rich domain models with immutable updates and repository interfaces in the domain layer.",
      step3Title: "Step 3: Implementing Data Service & Repository",
      step3Desc:
        "Implement data transfer objects, HTTP services with IApiService, mappers, and repository implementations.",
      step4Title: "Step 4: Crafting the ViewModel Hook",
      step4Desc:
        "Leverage useCrudViewModel with TanStack Query to manage pagination, sorting, search, and mutations.",
      step5Title: "Step 5: Building UI Presentation Components",
      step5Desc:
        "Construct Views using @core/ui design system components, strictly avoiding raw HTML form controls.",
      step6Title: "Step 6: Registering in the DI Container",
      step6Desc:
        "Wire the new service and repository into the module di.ts container with lazy getters.",
      step7Title: "Step 7: React + Vite Route Page Integration",
      step7Desc:
        "Add src/app/(modules)/{route}/page.tsx and register the route policy. Run pnpm routes and pnpm routes:check.",
    },
    addBackendModule: {
      title: "Backend Clean Architecture & CQRS",
      description:
        "Comprehensive tutorial on building backend modules in .NET 10 with AstraFlow CQRS, EF Core multi-tenancy, and outbox event dispatching.",
      intro:
        "Deep dive into creating enterprise-grade backend modules adhering to SCRIPE DDD principles, Result pattern, and isolated schema persistence.",
      prerequisitesTitle: "Prerequisites",
      stepsTitle: "Step-by-Step Architecture Guide",
      structureTitle: "Step 1: Solution Architecture & Project Structure",
      entityTitle: "Step 2: Domain Modeling & Auditable Entities",
      commandTitle: "Step 3: AstraFlow Commands, Handlers & Validators",
      diTitle: "Step 4: Infrastructure & EF Core Persistence",
      controllerTitle: "Step 5: ASP.NET Core Web API Controllers",
      registerTitle: "Step 6: Monolith Module Bootstrapping & DI Wiring",
      migrationNote: "Step 7: Generating & Executing Database Migrations",
      step1Title: "Step 1: Module Solution Scaffolding",
      step1Desc:
        "Create Domain, Application, and Infrastructure projects adhering to Clean Architecture boundary rules.",
      step2Title: "Step 2: Domain Entity Construction",
      step2Desc:
        "Derive entities from AuditableEntity with Guid identity, optimistic concurrency tokens, and domain events.",
      step3Title: "Step 3: CQRS Commands and Queries",
      step3Desc:
        "Build AstraFlow request handlers returning Result<T> alongside FluentValidation input validation rules.",
      step4Title: "Step 4: Persistence & Entity Configurations",
      step4Desc:
        "Configure isolated PostgreSQL/SQL Server schemas, entity mappings, indexes, and outbox tables in EF Core.",
      step5Title: "Step 5: API Controller Exposure",
      step5Desc:
        "Expose versioned REST endpoints returning RFC 7807 compliant error envelopes and Result unwrap responses.",
      step6Title: "Step 6: Dependency Injection Assembly",
      step6Desc:
        "Register services, AstraFlow handlers, and background workers in the module service collection extension.",
      step7Title: "Step 7: Multi-DB Migration Generation",
      step7Desc:
        "Generate provider-specific EF Core migrations using the scripe db CLI with schema verification.",
      step8Title: "Step 8: Automated Testing & Verification",
      step8Desc:
        "Write unit and integration tests verifying handler behavior, database transactions, and authorization rules.",
    },
    ujGettingStarted: {
      title: "Getting Started Journey",
      description:
        "End-to-end journey from initial repository clone to spinning up multi-tenant infrastructure and logging into SCRIPE Studio.",
      intro:
        "Experience a comprehensive walkthrough bootstrapping the complete SCRIPE ecosystem, verifying health checks, and provisioning your first tenant.",
      infoTitle: "Quick Start Note",
      infoContent:
        "Ensure Docker Desktop is running before launching developer infrastructure services.",
      step1Title: "Step 1: Developer CLI & Local Platform Boot",
      step1Desc:
        "Clone the repository, boot PostgreSQL, Redis, MinIO, RabbitMQ, and launch development servers.",
      step2Title: "Step 2: Exploring Swagger, API Playground & CLI Tools",
      step2Desc:
        "Access Swagger documentation, verify cluster readiness probes, and interact with the CLI tool suite.",
      toolCli: "SCRIPE CLI",
      toolCliDesc:
        "Powerful command-line tooling for module generation, migrations, and developer workflows.",
      toolSwagger: "Swagger & OpenAPI",
      toolSwaggerDesc:
        "Interactive REST API explorer detailing endpoints, authentication, and request schemas.",
      toolHealth: "Readiness Probes",
      toolHealthDesc:
        "Live health checking monitoring PostgreSQL, Redis, RabbitMQ, and MinIO availability.",
      step3Title: "Step 3: Super-Admin First Login & Security Setup",
      step3Desc:
        "Create or authenticate the root platform super-administrator account with mandatory two-factor authentication.",
      mfaNoticeTitle: "MFA Security Requirement",
      mfaNoticeContent:
        "Platform SuperAdmin roles strictly require time-based one-time password (TOTP) verification for all write actions.",
      stepEditionsTitle: "Prerequisite: Defining Editions & Entitlements",
      stepEditionsDesc:
        "Establish commercial editions, feature gates, and resource quota constraints via the Entitlements module.",
      step4Title: "Step 4: Multi-Tenant Provisioning & Domain Binding",
      step4Desc:
        "Provision tenant organizations, assign commercial tiers, configure custom subdomains, and isolate data schemas.",
      stepOrgCoreTitle: "Step 5: 5-Tier Organizational Hierarchy",
      stepOrgCoreDesc:
        "Model business units, regional branches, departments, cost centers, and teams in the Organization Core.",
      step6Title: "Step 6: Visual Branding & Studio Login Customization",
      step6Desc:
        "Customize color palettes, typography, organization logos, and authentication split-panel layouts.",
    },
    ujVenueBooking: {
      title: "Venue Booking Journey",
      description:
        "Comprehensive walkthrough of campus venue setup, real-time availability slot locking, and booking lifecycle workflows.",
      intro:
        "Explore the complete sports facility operations workflow from court creation to reservation check-in and automated notifications.",
      infoTitle: "Concurrency Guard",
      infoContent:
        "Redis distributed locking prevents double-booking across concurrent customer reservation attempts.",
      step1Title: "Step 1: Campus & Facility Configuration",
      step1Desc:
        "Define sports campuses, indoor arenas, outdoor fields, surface types, and operating hours.",
      step2Title: "Step 2: Real-Time Availability & Slot Locking",
      step2Desc:
        "Query dynamic court schedules and acquire transient distributed locks on selected reservation slots.",
      step3Title: "Step 3: Customer Reservation & Checkout Flow",
      step3Desc:
        "Submit booking details, calculate dynamic pricing, and transition status from Pending to Reserved.",
      step4Title: "Step 4: Equipment & Coach Add-On Allocation",
      step4Desc:
        "Attach rental gear, lighting packages, and certified coaching sessions to active court reservations.",
      step5Title: "Step 5: QR Code Check-In & Access Control",
      step5Desc:
        "Generate encrypted time-sensitive QR passes for turnstile hardware verification and patron entry.",
    },
    ujPricingFinance: {
      title: "Pricing & Finance Journey",
      description:
        "Master class in configuring dynamic surge pricing matrices, payment gateway processing, and double-entry ledger bookkeeping.",
      intro:
        "Follow financial operations from demand-driven tariff rate calculations to reconciliation across multi-currency chart of accounts.",
      infoTitle: "Double-Entry Guarantee",
      infoContent:
        "Every ledger transaction strictly enforces debits equaling credits with zero round-off floating point errors.",
      step1Title: "Step 1: Dynamic Rate Rules & Surge Configuration",
      step1Desc:
        "Establish peak-hour multipliers, weekend surcharge tables, and member discount tiers.",
      step2Title: "Step 2: Checkout & Payment Intent Creation",
      step2Desc:
        "Initiate secure payment sessions via Stripe, Fawry, or HyperPay with cryptographic signature verification.",
      step3Title: "Step 3: Webhook Ingestion & Transaction Confirmation",
      step3Desc:
        "Handle asynchronous payment provider webhooks idempotently using the transactional outbox pattern.",
      step4Title: "Step 4: Double-Entry Ledger Posting",
      step4Desc:
        "Automatically post balanced debit and credit journal entries to revenue, tax, and accounts receivable accounts.",
      step5Title: "Step 5: Automated Invoicing & VAT Compliance",
      step5Desc:
        "Emit ZATCA-compliant electronic tax invoices with embedded QR cryptographic digests and audit tracking.",
    },
    ujWorkforceCrm: {
      title: "Workforce CRM Journey",
      description:
        "In-depth guide covering employee onboarding, coach scheduling rosters, payroll calculation, and patron CRM relationship records.",
      intro:
        "Streamline athletic staff administration, trainer certification tracking, shift rosters, and customer CRM interactions.",
      infoTitle: "Role-Based Access Control",
      infoContent:
        "Workforce profiles and sensitive compensation data are strictly guarded by granular PBAC permissions.",
      step1Title: "Step 1: Staff Onboarding & Profile Setup",
      step1Desc:
        "Create staff records, assign employment contracts, record national IDs, and configure permission groups.",
      step2Title: "Step 2: Coach Skill & Certification Matrix",
      step2Desc:
        "Track CPR certifications, coaching badges, license expiry dates, and automated renewal reminders.",
      step3Title: "Step 3: Shift Rostering & Availability Calendars",
      step3Desc:
        "Build weekly staff rosters, handle swap requests, and manage facility coverage requirements.",
      step4Title: "Step 4: Patron CRM 360 & Loyalty Profiles",
      step4Desc:
        "Maintain unified customer records with booking history, membership tiers, preferences, and support tickets.",
      step5Title: "Step 5: Payroll & Hourly Commission Computation",
      step5Desc:
        "Calculate monthly staff disbursements based on logged court hours, private lessons, and sales commissions.",
    },
    ujCustomFieldsPlugins: {
      title: "Custom Fields & Plugins Journey",
      description:
        "Comprehensive tutorial on extending platform entities with dynamic encrypted custom fields and registering sandbox plugins.",
      intro:
        "Learn how to dynamically alter data models at runtime with zero database downtime and package modular plugin extensions.",
      infoTitle: "Schema Safety Guard",
      infoContent:
        "Dynamic custom field values are stored in encrypted JSON documents with JSON Schema schema validation.",
      step1Title: "Step 1: Defining Custom Field Metadata",
      step1Desc:
        "Create custom field definitions with data types, validation rules, encryption flags, and tenant visibility.",
      step2Title: "Step 2: Entity Schema Extension & Dynamic Form Rendering",
      step2Desc:
        "Bind custom attributes to core entities like Venue or Booking, auto-rendering interactive UI inputs in Studio.",
      step3Title: "Step 3: Plugin Architecture & Sandbox Registration",
      step3Desc:
        "Author standalone plugin packages exposing extension points, UI widgets, and AstraFlow event hooks.",
      step4Title: "Step 4: Lifecycle Hooks & Secure WebAssembly Execution",
      step4Desc:
        "Execute plugin business logic safely in an isolated WebAssembly sandbox with restricted system capabilities.",
    },
    ujComplianceGovernance: {
      title: "Compliance & Governance Journey",
      description:
        "Operational master class for data protection officers covering GDPR right-to-erasure, audit forensics, and SOC2 evidence logging.",
      intro:
        "Ensure ironclad compliance with international privacy mandates, immutable audit logging, and automated forensic data export.",
      infoTitle: "Immutable Audit Record",
      infoContent:
        "Audit entries are cryptographically chained and persisted in append-only storage to guarantee non-repudiation.",
      step1Title: "Step 1: Real-Time Security Incident Monitoring",
      step1Desc:
        "Monitor authentication failures, rate limit spikes, and unauthorized permission escalation attempts in real-time.",
      step2Title: "Step 2: System Audit Log Forensics",
      step2Desc:
        "Query structured audit trails with tenant filtering, actor attribution, affected entity IDs, and before/after diffs.",
      step3Title: "Step 3: GDPR Data Subject Rights (DSR) Erasure Request",
      step3Desc:
        "Execute automated data subject right-to-erasure requests with cascading anonymization across all modular schemas.",
      step4Title: "Step 4: Executive BI Dashboards & Event Streaming",
      step4Desc:
        "Stream compliance and performance telemetry to ClickHouse and visualize governance KPIs on executive dashboards.",
    },
  },
};
