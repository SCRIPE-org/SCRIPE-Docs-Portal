/**
 * Exported constant defining parameters and fields for zh configurations.
 */
export const zh = {
  modules: {
    userSubscriptions: {
      title: "User Subscriptions",
      description: "当前客户账户的订阅 · GET /api/v1/user-subscriptions/current",
      intro: "客户可以订阅租户提供的套餐。订阅记录试用期、计费周期、续订和取消信息。",
      entityTitle: "UserSubscription Entity",
      entityIntro:
        "UserSubscription 将 CustomerAccount 与 TenantPlan 关联。商业字段 UserId 以 Guid 存储 Identity.CustomerAccount.Id，不使用跨模块外键。",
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
        "UserFeatureCheckerService.GetFeatureValueAsync 根据客户账户、租户及功能键查询功能值。",
      reconciliationTitle: "UserSubscriptionReconciliationJob",
      reconciliationIntro:
        "A daily background job (5:00 AM UTC) handles automatic subscription transitions: Trial → Active (when trial ends and auto-renew is on), Active → Expired (when subscription period ends and auto-renew is off), and Auto-Renew (create a new subscription row for the next period). This mirrors the SubscriptionReconciliationJob for Tier 1.",
      immutableTitle: "Immutable Design (Cancel + Replace)",
      immutableIntro:
        "Following the 'New Row Pattern', renewals create a NEW UserSubscription row rather than updating the existing record. Cancellations mark the current subscription as Cancelled. This preserves a complete audit trail per billing cycle.",
      selfServiceTitle: "当前客户账户的订阅",
      selfServiceIntro:
        "GET /api/v1/user-subscriptions/current · 服务器通过访问令牌识别客户，并返回该客户在当前租户中的有效订阅。 (200 OK / 204 No Content)",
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
      endpointsIntro: "管理操作需要相应权限。自助服务需要客户账户。",
      ep: {
        list: "List subscriptions (paginated, filterable by status/plan/user)",
        get: "Get subscription details by ID",
        create: "Assign a user to a plan (create subscription)",
        cancel: "Cancel a subscription",
        renew: "Renew a cancelled subscription (creates new row)",
        me: "当前客户账户的订阅",
      },
    },
  },
};
