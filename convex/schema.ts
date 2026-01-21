import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  tasks: defineTable({
    clerkId: v.string(),
    title: v.string(),
    description: v.string(),
    completed: v.boolean(),
    createdAt: v.optional(v.number()),
  })
  .index("by_clerkId", ["clerkId"]),

  usuarios: defineTable({
    nombre: v.string(),
    apellido: v.string(),
    email: v.string(),
    clerkId: v.string(),
    rol: v.string(),
    activo: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.optional(v.number()),
    metadata: v.optional(v.object({})), 
  })
  .index("by_email", ["email"])
  .index("by_clerkId", ["clerkId"]),

  subscription: defineTable({
    userId: v.id("usuarios"),
    stripeCustomerId: v.string(),
    stripeSubscriptionId: v.string(),
    currency: v.string(),
    plan: v.string(),
    status: v.union(
      v.literal("active"),
      v.literal("past_due"),
      v.literal("canceled"),
      v.literal("trialing"),
      v.literal("inactive"),
      v.literal("incomplete"),
      v.literal("incomplete_expired"),
      v.literal("unpaid"),
      v.literal("paused")
    ),
    currentPeriodStart: v.number(),
    currentPeriodEnd: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_stripeSubscriptionId", ["stripeSubscriptionId"])
    .index("by_userId", ["userId"])
    .index("by_status", ["status"]),
})