import { z } from "zod";

export const userSchema = z.object({
  _id: z.string().optional(),
  nombre: z
    .string()
    .min(2, { message: "El nombre debe tener al menos 2 caracteres" })
    .max(50, { message: "El nombre no puede tener más de 50 caracteres" }),
  apellido: z
    .string()
    .min(2, { message: "El apellido debe tener al menos 2 caracteres" })
    .max(50, { message: "El apellido no puede tener más de 50 caracteres" }),
  email: z
    .email({ message: "Ingrese un correo electrónico válido" }),
  activo: z.boolean(),
  rol: z
    .string()
    .min(2, { message: "El rol debe tener al menos 4 caracteres" })
    .max(50, { message: "El rol no puede tener más de 50 caracteres" }),
  clerkId: z.string().optional(),
  createdAt: z.number().optional(),
});

export type UserFormValues = z.infer<typeof userSchema>;