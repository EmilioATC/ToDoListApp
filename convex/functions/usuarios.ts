import { UserJSON } from "@clerk/backend";
import { internalMutation, mutation, query } from "../_generated/server";
import { v, Validator } from "convex/values";

export const guardarUsuario = mutation({
  args: v.object({
    nombre: v.string(),
    apellido: v.string(),
    email: v.string(),
    clerkId: v.string(),
    rol: v.string(),
    activo: v.boolean(),
    createdAt: v.number(),
    metadata: v.optional(v.object({})),
  }),
  handler: async (ctx, args) => {
    await ctx.db.insert("usuarios", args);
  },
});

export const obtenerUsuarios = query({
  handler: async (ctx) => {
    return await ctx.db.query("usuarios").collect();
  },
});

export const actualizarEstadoUsuario = mutation({
  args: v.object({
    usuarioId: v.id("usuarios"),
    activo: v.boolean(),
    clerkIdUser: v.string(),
  }),
  handler: async (ctx, args) => {
    const usuario = await ctx.db
      .query("usuarios")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkIdUser))
      .unique();
    if (usuario?.rol === "user") {
      return {
        success: false,
        error: "Este usuario no tiene permisos para crear un usuario.",
      };
    }

    await ctx.db.patch(args.usuarioId, { activo: args.activo });
  },
});

export const eliminarUsuario = mutation({
  args: v.object({
    usuarioId: v.id("usuarios"),
  }),
  handler: async (ctx, args) => {
    await ctx.db.delete(args.usuarioId);
  },
});

export const obtenerUsuarioPorId = query({
  args: { id: v.id("usuarios") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});
export const obtenerRolUsuarioPorClerkId = query({
  args: { id: v.string() },
  handler: async (ctx, args) => {
    const usuario = await ctx.db
      .query("usuarios")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.id))
      .unique();
    return usuario?.rol;
  },
});

export const obtenerUsuarioPorClerkId = query({
  args: { clerkId: v.string() },
  handler: async (ctx, args) => {
    const usuario = await ctx.db
      .query("usuarios")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .unique();
    return usuario;
  },
});

export const actualizarUsuario = mutation({
  args: v.object({
    usuarioId: v.id("usuarios"),
    nuevosDatos: v.object({
      nombre: v.string(),
      apellido: v.string(),
      email: v.string(),
      rol: v.string(),
      activo: v.boolean(),
      metadata: v.optional(v.object({})),
    }),
  }),
  handler: async (ctx, args) => {
    await ctx.db.patch(args.usuarioId, args.nuevosDatos);
  },
});

export const cambiarCorreo = mutation({
  args: {
    oldEmail: v.string(),
    newEmail: v.string(),
  },
  handler: async (ctx, args) => {
    const users = await ctx.db
      .query("usuarios")
      .filter((q) => q.eq(q.field("email"), args.oldEmail))
      .collect();

    if (users.length === 0) {
      return { success: false, message: "Usuario no encontrado con ese correo." };
    }

    const user = users[0];

    await ctx.db.patch(user._id, {
      email: args.newEmail,
    });

    return { success: true, message: "Correo actualizado correctamente." };
  },
});

// Clerk Functions
export const upsertFromClerk = internalMutation({
  args: { data: v.any() as Validator<UserJSON> },
  async handler(ctx, { data }) {
    if (!data.id) {
      throw new Error("Clerk user ID is required");
    }

    let email = "";
    if (data.email_addresses && data.email_addresses.length > 0) {
      email = data.email_addresses[0]?.email_address || "";
    }
    const userAttributes = {
      nombre: data.first_name ?? "",
      apellido: data.last_name ?? "",
      email: email,
      rol: data.public_metadata.rol ?? "user",
      clerkId: data.id,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      activo: true,
    };

    const user = await ctx.db
      .query("usuarios")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", data.id))
      .unique();

    if (user === null) {
      await ctx.db.insert("usuarios", { ...userAttributes, rol: "superadmin" });
    } else {
      await ctx.db.patch(user._id, {
        ...userAttributes,
        rol: user.rol,
        createdAt: user.createdAt,
      });
    }
  },
});

export const deleteFromClerk = internalMutation({
  args: { clerkUserId: v.string() },
  async handler(ctx, { clerkUserId }) {
    const user = await ctx.db
      .query("usuarios")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkUserId))
      .unique();
    if (user !== null) {
      await ctx.db.delete(user._id);
    }
  },
});
