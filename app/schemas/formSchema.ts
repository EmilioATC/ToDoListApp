import {z} from "zod"

export const formSchema = z.object({
  title: z.string().trim().min(1, "El titulo no puede estar vacío").max(70,"El titulo no puede exceder los 70 caracteres"),
  description: z.string().trim().min(1, "La descripción no puede estar vacío").max(70,"La descripción no puede exceder los 70 caracteres"),
  completed: z.boolean().optional(),
})

export type FormData = z.infer<typeof formSchema>