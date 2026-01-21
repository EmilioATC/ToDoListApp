"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { formSchema, FormData } from "@/app/schemas/formSchema"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Plus, Loader2, AlertTriangle, CreditCard } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { useUserStore } from "@/app/stores/usuarioStore"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import Link from "next/link"
import { useStripeCheckout } from "@/hooks/use-stripe-checkout"

export default function TaskForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [showSubscriptionDialog, setShowSubscriptionDialog] = useState(false)
    const clerkId = useUserStore((state) => state.clerkId);
    const { createCheckoutSession, loading: checkoutLoading } = useStripeCheckout()
    

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: "",
            description: "",
        }
    })

    const createTask = useMutation(api.functions.tasks.createTask)

    const onSubmit = async (dataForm: FormData) => {

        try {
            setIsSubmitting(true)
            const task = await createTask({
                title: dataForm.title,
                description: dataForm.description,
                clerkId: clerkId ?? ""
            })

            if (task?.success === true) {
                form.reset()
                toast.success("¡Tarea creada!", { description: "Tu tarea se ha agregado exitosamente." });
            } else if (task?.success === false && task.subscriptions === false) {
                setShowSubscriptionDialog(true)
            } else {
                toast.warning("Error", { description: "No se pudo crear la tarea. Intenta de nuevo." });
                console.error(task?.error)
            }



        } catch (error) {
            toast.warning("Error", { description: "No se pudo crear la tarea. Intenta de nuevo." });
            console.error(error)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
            <Card className="w-full max-w-2xl mx-auto border-2">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold">Nueva tarea</CardTitle>
                    <CardDescription>
                        Crea una nueva tarea para mantener tu productividad organizada
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Título</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Ej: Completar reporte mensual"
                                                {...field}
                                                disabled={isSubmitting}
                                            />
                                        </FormControl>
                                        <FormDescription>
                                            Un título breve y descriptivo para tu tarea
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Descripción</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Ej: Revisar métricas, preparar gráficas y enviar al equipo"
                                                className="min-h-25 resize-none"
                                                {...field}
                                                disabled={isSubmitting}
                                            />
                                        </FormControl>
                                        <FormDescription>
                                            Detalles adicionales sobre lo que necesitas hacer
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Creando...
                                    </>
                                ) : (
                                    <>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Agregar tarea
                                    </>
                                )}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <Dialog open={showSubscriptionDialog} onOpenChange={setShowSubscriptionDialog}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader className="space-y-3">
                        <div className="flex justify-center">
                            <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-950/40">
                                <AlertTriangle className="h-8 w-8 text-amber-600 dark:text-amber-400" />
                            </div>
                        </div>
                        <div className="text-center space-y-2">
                            <DialogTitle className="text-xl">Límite de tareas alcanzado</DialogTitle>
                            <DialogDescription className="text-base">
                                Has alcanzado el máximo de tareas permitidas en tu plan actual
                            </DialogDescription>
                        </div>
                    </DialogHeader>

                    <div className="space-y-4 py-4">
                        <div className="bg-amber-50 dark:bg-amber-950/20 rounded-lg p-4 space-y-2">
                            <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">
                                ¿Qué necesitas hacer?
                            </p>
                            <ul className="text-sm text-amber-800 dark:text-amber-200 space-y-1">
                                <li>✓ Actualiza a un plan premium para crear más tareas</li>
                                <li>✓ Elimina tareas completadas que no necesites</li>
                                <li>✓ Completa tus tareas actuales primero</li>
                            </ul>
                        </div>

                        <div className="flex flex-col gap-3">
                            <Link href="/tasks" className="w-full">
                                <Button
                                    className="w-full"
                                    onClick={() => setShowSubscriptionDialog(false)}
                                >
                                    Ir a mis tareas
                                </Button>
                            </Link>
                            <Button
                                size="sm"
                                onClick={() => createCheckoutSession(process.env.NEXT_PUBLIC_STRIPE_PRICE_ID!)}
                                disabled={checkoutLoading}
                                className="shrink-0 bg-yellow-600 hover:bg-yellow-700 text-white dark:bg-yellow-600 dark:hover:bg-yellow-700"
                            >
                                <CreditCard className="h-4 w-4 mr-2" />
                                {checkoutLoading ? "Procesando..." : "Actualizar plan"}
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => setShowSubscriptionDialog(false)}
                            >
                                Cerrar
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>

    )
}