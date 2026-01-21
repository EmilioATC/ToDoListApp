"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Loader2 } from "lucide-react"
import Link from "next/link"

export default function CancelPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular procesamiento
    const timer = setTimeout(() => {
      setLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 via-background to-background dark:from-orange-950/20 dark:via-background dark:to-background flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        <Card className="border-2 border-orange-500/50 shadow-lg dark:border-orange-500/30">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-3 rounded-full bg-orange-100 dark:bg-orange-950/40">
                <AlertTriangle className="h-12 w-12 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
            <div className="space-y-2">
              <CardTitle className="text-2xl">Pago Cancelado</CardTitle>
              <CardDescription className="text-base">
                No se realizó ningún cargo a tu cuenta
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="bg-orange-50 dark:bg-orange-950/20 rounded-lg p-4">
              <p className="text-sm text-orange-900 dark:text-orange-200">
                Saliste del proceso de pago. Tu suscripción no ha sido activada.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-muted-foreground text-center">
                Puedes intentar nuevamente cuando estés listo para completar tu suscripción.
              </p>

              <div className="flex flex-col gap-2">
                <Link href="/tasks" className="w-full">
                  <Button className="w-full">
                    Volver a Mis Tareas
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => router.back()}
                >
                  Atrás
                </Button>
              </div>
            </div>

            <div className="text-xs text-muted-foreground text-center space-y-2">
              <p>¿Necesitas ayuda?</p>
              <p>Contacta a nuestro equipo de soporte para más información sobre nuestros planes</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
