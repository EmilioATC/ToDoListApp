import { v } from "convex/values";
import { mutation, query } from "../_generated/server";

export const getTask = query({
  args: { clerkId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("tasks")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .collect();
  },
});

export const createTask = mutation({
  args: { title: v.string(), description: v.string(), clerkId: v.string() },
  handler: async (ctx, args) => {
    const { title, description, clerkId } = args;
    try {
      const usuario = await ctx.db
        .query("usuarios")
        .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
        .unique();
      if (!usuario?._id) {
        throw new Error("No se encontró el usuario.");
      }
      const tasks = await ctx.db
        .query("tasks")
        .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
        .collect();
      const subscription = await ctx.db
        .query("subscription")
        .withIndex("by_userId", (q) => q.eq("userId", usuario?._id))
        .filter((q) => q.eq(q.field("status"), "active")) 
      .first();
      if (tasks.length >= 5 && (!subscription|| subscription === undefined || subscription === null)) {
        return {
          success: false,
          subscriptions: false
        };
      }
      await ctx.db.insert("tasks", {
        clerkId,
        title,
        description,
        completed: false,
        createdAt: Date.now(),
      });
      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Error desconocido",
      };
    }
  },
});

export const updateTask = mutation({
  args: { id: v.id("tasks"), title: v.optional(v.string()), description: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const { id, ...fieldsToUpdate } = args;
    return await ctx.db.patch(id, {
      ...fieldsToUpdate,
    });
  },
});

export const updateCompletedTask = mutation({
  args: { id: v.id("tasks") },
  handler: async (ctx, args) => {
    const tasks = await ctx.db.get(args.id);
    if (tasks === null) return;
    return await ctx.db.patch(args.id, {
      completed: !tasks.completed,
    });
  },
});

export const deleteTask = mutation({
  args: { id: v.id("tasks") },
  handler: async (ctx, args) => {
    return await ctx.db.delete(args.id);
  },
});
