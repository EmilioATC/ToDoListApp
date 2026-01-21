"use client"

import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Sparkles, ArrowRight, Mail } from "lucide-react"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get("session_id")

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
        <Card className="border-2 shadow-xl overflow-hidden">
          <div className="bg-linear-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-b-2">
            <CardHeader className="text-center space-y-6 pb-8">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping" />
                  <div className="relative w-20 h-20 rounded-full bg-green-500 dark:bg-green-600 flex items-center justify-center shadow-lg">
                    <CheckCircle2 className="h-10 w-10 text-white" strokeWidth={2.5} />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-center gap-2">
                  <h1 className="text-3xl font-bold">¡Pago Exitoso!</h1>
                  <Sparkles className="h-6 w-6 text-yellow-500" />
                </div>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  Tu suscripción premium ha sido activada correctamente. ¡Bienvenido a TaskFlow Pro!
                </p>
              </div>

              <div className="flex justify-center">
                <Badge className="bg-green-500 hover:bg-green-600 text-white">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Suscripción Activa
                </Badge>
              </div>
            </CardHeader>
          </div>

          <CardContent className="space-y-6 pt-6">
            {/* Detalles de la transacción */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground">
                Detalles de la transacción
              </h3>
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Estado:</span>
                  <span className="font-medium text-green-600 dark:text-green-500">Completado</span>
                </div>
                <Separator />
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">ID de Sesión:</p>
                  <p className="text-xs font-mono bg-background px-2 py-1 rounded border break-all">
                    {sessionId}
                  </p>
                </div>
              </div>
            </div>

            {/* Beneficios desbloqueados */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground">
                Beneficios desbloqueados
              </h3>
              <div className="space-y-2">
                {[
                  "Tareas ilimitadas",
                  "Sincronización en todos tus dispositivos",
                  "Estadísticas avanzadas",
                  "Soporte prioritario"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-3 w-3 text-green-600 dark:text-green-500" />
                    </div>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Acciones */}
            <div className="space-y-3">
              <Link href="/tasks" className="block">
                <Button className="w-full" size="lg">
                  Ir a Mis Tareas
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              
              <div className="grid grid-cols-2 gap-2">
                <Link href="/users" className="block">
                  <Button variant="outline" className="w-full">
                    Ver Usuarios
                  </Button>
                </Link>
                <Link href="/settings" className="block">
                  <Button variant="outline" className="w-full">
                    Configuración
                  </Button>
                </Link>
              </div>
            </div>

            {/* Footer de soporte */}
            <div className="bg-muted/30 rounded-lg p-4 text-center space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <p className="text-xs font-medium">¿Necesitas ayuda?</p>
              </div>
              <p className="text-xs text-muted-foreground">
                Contacta a nuestro equipo de soporte en{" "}
                <a href="mailto:soporte@taskflow.com" className="text-foreground hover:underline font-medium">
                  soporte@taskflow.com
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}