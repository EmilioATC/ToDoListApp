import { v } from "convex/values";
import { internalMutation, internalQuery, query } from "../_generated/server";

export const saveSubscription = internalMutation({
  args: {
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
      v.literal("paused"),
    ),
    currentPeriodStart: v.number(),
    currentPeriodEnd: v.number()
  },
  handler: async (ctx, args) => {

    const existing = await ctx.db
      .query("subscription")
      .filter((q) => q.eq(q.field("status"), "active"))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, { status: "inactive", updatedAt: Date.now() });
    }

    await ctx.db.insert("subscription", {
      userId: args.userId,
      stripeCustomerId: args.stripeCustomerId,
      stripeSubscriptionId: args.stripeSubscriptionId,
      currency: args.currency,
      plan: args.plan,
      status: args.status,
      currentPeriodStart: args.currentPeriodStart,
      currentPeriodEnd: args.currentPeriodEnd,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const updateSubscription = internalMutation({
  args: {
    stripeSubscriptionId: v.string(),
    status: v.union(
      v.literal("active"),
      v.literal("past_due"),
      v.literal("canceled"),
      v.literal("trialing"),
      v.literal("inactive")
    ),
  },
  handler: async (ctx, args) => {
    const subscription = await ctx.db
      .query("subscription")
      .withIndex("by_stripeSubscriptionId", (q) => q.eq("stripeSubscriptionId", args.stripeSubscriptionId))
      .first();

    if (!subscription) {
      throw new Error("Subscription not found");
    }

    const updateData: { status: typeof args.status; updatedAt: number } = {
      status: args.status,
      updatedAt: Date.now()
    };

    await ctx.db.patch(subscription._id, updateData);
  },
});

export const getSubscriptionByStripeId = internalQuery({
  args: {
    stripeSubscriptionId: v.string(),
  },
  handler: async (ctx, args) => {
    const subscription = await ctx.db
      .query("subscription")
      .withIndex("by_stripeSubscriptionId", (q) => q.eq("stripeSubscriptionId", args.stripeSubscriptionId))
      .first();

    return subscription;
  },
});

export const getAllSubscriptionsByUserId = query({
   args: {
    clerkId: v.string(),
  },
  handler: async (ctx, args) => {
    const usuario = await ctx.db
      .query("usuarios")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .unique();
    if (!usuario?._id){
      throw new Error("No se encontró el usuario.");
    }
    const subscriptions = await ctx.db
      .query("subscription")
      .withIndex("by_userId", (q) => q.eq("userId", usuario?._id))
      .filter((q) => q.eq(q.field("status"), "active")) 
      .first();

    return subscriptions;
  },
});