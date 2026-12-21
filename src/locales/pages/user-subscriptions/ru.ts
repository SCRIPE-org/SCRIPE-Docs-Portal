/**
 * Exported constant defining parameters and fields for ru configurations.
 */
export const ru = {
  modules: {
    userSubscriptions: {
      title: "User Subscriptions",
      description: "Подписка текущего клиента · GET /api/v1/user-subscriptions/current",
      intro:
        "Клиенты выбирают тарифы своей организации. Подписка хранит сведения о пробном периоде, расчётных периодах, продлении и отмене.",
      entityTitle: "UserSubscription Entity",
      entityIntro:
        "UserSubscription связывает CustomerAccount с TenantPlan. Поле UserId хранит Identity.CustomerAccount.Id в формате Guid без внешнего ключа между модулями.",
      statusTitle: "Subscription Status Lifecycle",
      statusIntro:
        "User subscriptions move through 6 states. Terminal states (Cancelled, Expired) cannot be reactivated — a new subscription must be created instead.",
      statusFree: "Free — User is on a free plan with no billing",
      statusTrial: "Trial — User is in a trial period (expires at TrialEndsAt)",
      statusActive: "Active — User has a paid, active subscription",
      statusPastDue: "PastDue — Payment has failed, grace period in progress",
      statusCancelled: "Cancelled — Subscription was manually cancelled",
      statusExpired: "Expired — Subscription period ended without renewal",
      featureCheckerTitle: "UserFeatureCheckerService",
      featureCheckerIntro:
        "UserFeatureCheckerService.GetFeatureValueAsync определяет значение по учётной записи клиента, организации и ключу функции.",
      reconciliationTitle: "UserSubscriptionReconciliationJob",
      reconciliationIntro:
        "A daily background job (5:00 AM UTC) handles automatic subscription transitions: Trial → Active (when trial ends and auto-renew is on), Active → Expired (when subscription period ends and auto-renew is off), and Auto-Renew (create a new subscription row for the next period). This mirrors the SubscriptionReconciliationJob for Tier 1.",
      immutableTitle: "Immutable Design (Cancel + Replace)",
      immutableIntro:
        "Following the 'New Row Pattern', renewals create a NEW UserSubscription row rather than updating the existing record. Cancellations mark the current subscription as Cancelled. This preserves a complete audit trail per billing cycle.",
      selfServiceTitle: "Подписка текущего клиента",
      selfServiceIntro:
        "GET /api/v1/user-subscriptions/current · Сервер определяет клиента по токену доступа и возвращает его активную подписку в текущей организации. (200 OK / 204 No Content)",
      eventsTitle: "Domain Events",
      eventsIntro:
        "The following domain events are fired by user subscription commands and can be consumed by webhook handlers or notification systems:",
      event1: "UserSubscriptionCreatedEvent — Fired when a new subscription is assigned",
      event2: "UserSubscriptionCancelledEvent — Fired when a subscription is cancelled",
      event3: "UserSubscriptionRenewedEvent — Fired when a subscription is renewed",
      contextTitle: "Tenant Context Required",
      contextIntro:
        "User Subscriptions require a valid tenant context. The menu item is gated by RequiresTenantContext = true. System admins must drill down into a tenant or use impersonation to access this page.",
      endpointsTitle: "API Endpoints",
      endpointsIntro:
        "Для управления нужны соответствующие разрешения. Для самообслуживания требуется учётная запись клиента.",
      ep: {
        list: "List subscriptions (paginated, filterable by status/plan/user)",
        get: "Get subscription details by ID",
        create: "Assign a user to a plan (create subscription)",
        cancel: "Cancel a subscription",
        renew: "Renew a cancelled subscription (creates new row)",
        me: "Подписка текущего клиента",
      },
    },
  },
};
