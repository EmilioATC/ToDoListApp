"use client"

import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import Form from "@/components/form"
import Task from "@/components/task"
import { Loader2, ListTodo, CheckCircle2, Circle, AlertTriangle, CreditCard } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useUserStore } from "@/app/stores/usuarioStore"
import { Button } from "@/components/ui/button"
import { useStripeCheckout } from "@/hooks/use-stripe-checkout"

export default function Home() {
  const removeTask = useMutation(api.functions.tasks.deleteTask)
  const clerkId = useUserStore((state) => state.clerkId);
  const usuario = useQuery(api.functions.usuarios.obtenerUsuarioPorClerkId, clerkId ? { clerkId } : 'skip')
  const toDoList = useQuery(api.functions.tasks.getTask, clerkId ? { clerkId } : 'skip')
  const updateToDo = useMutation(api.functions.tasks.updateTask)
  const updateCompletedToDo = useMutation(api.functions.tasks.updateCompletedTask)
  const { createCheckoutSession, loading: checkoutLoading } = useStripeCheckout()

  const subscription = useQuery(api.functions.subscriptions.getAllSubscriptionsByUserId, clerkId ? { clerkId } : 'skip')

  const completedTasks = toDoList?.filter(task => task.completed) || []
  const pendingTasks = toDoList?.filter(task => !task.completed) || []
  const totalTasks = toDoList?.length || 0

  if (toDoList === undefined || usuario === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Cargando tareas...</p>
        </div>
      </div>
    )
  }

  if (usuario && !usuario.activo) {
    return (
      <div className="min-h-screen bg-linear-to-br from-red-50 via-background to-background dark:from-orange-950/20 dark:via-background dark:to-background flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-sm">
          <Card className="border-2 border-red-500/50 shadow-lg dark:border-red-500/30">
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-col items-center text-center space-y-4">
                {/* Ícono */}
                <div className="p-3 rounded-lg bg-red-100 dark:bg-red-950/40">
                  <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-500" />
                </div>

                {/* Título y subtítulo */}
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-red-700 dark:text-red-500">
                    Cuenta Bloqueada
                  </h2>
                  <p className="text-xs sm:text-sm text-red-600 dark:text-red-450">
                    Acceso Restringido
                  </p>
                </div>

                {/* Contenido */}
                <div className="space-y-3 w-full text-left bg-red-50 dark:bg-red-950/20 p-3 rounded-lg border border-red-200 dark:border-red-800/50">
                  <p className="text-sm text-red-900 dark:text-red-100 leading-relaxed">
                    Tu cuenta ha sido <span className="font-semibold">bloqueada por el administrador</span>. No tienes acceso a la plataforma en este momento.
                  </p>

                  <p className="text-xs text-red-700 dark:text-red-200 leading-relaxed">
                    Contacta con el equipo de administración si crees que esto es un error.
                  </p>
                </div>

                {/* Botón */}
                <Button disabled className="w-full mt-2 bg-red-500/20 text-red-700 dark:bg-red-950/40 dark:text-red-500 cursor-not-allowed hover:bg-red-500/20">
                  Acceso Bloqueado
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }
console.log(subscription)
  return (
    <>
      {(toDoList.length >= 5 && (!subscription || subscription === undefined || subscription === null)) ? <div className="p-4">
        <Alert className="border-l-4 border-l-yellow-600 bg-yellow-50 dark:bg-yellow-950/10 border-yellow-200 grid grid-cols-1 gap-4 dark:border-yellow-900/50">
          <div className="flex items-start gap-4 ">
            <div className="shrink-0 mt-0.5">
              <div className="w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-500" />
              </div>
            </div>

            <div className="flex-1 space-y-2">
              <AlertTitle className="text-base font-semibold text-yellow-900 dark:text-yellow-100">
                Límite de tareas alcanzado
              </AlertTitle>
              <AlertDescription className="text-sm text-yellow-800 dark:text-yellow-200/90 leading-relaxed">
                Has llegado al máximo de tareas permitidas en tu plan actual. Actualiza para seguir creando y organizando sin límites.
              </AlertDescription>
            </div>
            <div className="flex flex-col items-center">
              <Button
                size="sm"
                onClick={() => createCheckoutSession(process.env.NEXT_PUBLIC_STRIPE_PRICE_ID!)}
                disabled={checkoutLoading}
                className="shrink-0 bg-yellow-600 hover:bg-yellow-700 text-white dark:bg-yellow-600 dark:hover:bg-yellow-700"
              >
                <CreditCard className="h-4 w-4 mr-2" />
                {checkoutLoading ? "Procesando..." : "Actualizar plan"}
              </Button>
            </div>

          </div>
        </Alert>
      </div>
        : null}


      <div className="min-h-screen  bg-background">

        <div className="container mx-auto px-4 p-8 max-w-7xl">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <ListTodo className="h-8 w-8" />
              <h1 className="text-4xl font-bold">Mis Tareas</h1>
            </div>
            <p className="text-muted-foreground">
              Organiza tu día y mantén el control de tus pendientes
            </p>
          </div>

          {totalTasks > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card>
                <CardContent >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total</p>
                      <p className="text-3xl font-bold">{totalTasks}</p>
                    </div>
                    <ListTodo className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Pendientes</p>
                      <p className="text-3xl font-bold">{pendingTasks.length}</p>
                    </div>
                    <Circle className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Completadas</p>
                      <p className="text-3xl font-bold">{completedTasks.length}</p>
                    </div>
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <div className="mb-8">
            <Form />
          </div>




          <Separator className="my-8" />

          <div>
            {totalTasks === 0 ? (
              <Card>
                <CardContent >
                  <div className="flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                      <ListTodo className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No hay tareas aún</h3>
                    <p className="text-muted-foreground max-w-sm">
                      Comienza creando tu primera tarea para organizar tu día
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Tabs defaultValue="all" className="w-full">
                <div className="flex items-center justify-between">
                  <TabsList>
                    <TabsTrigger value="all" className="gap-2">
                      Todas
                      <Badge variant="secondary">{totalTasks}</Badge>
                    </TabsTrigger>
                    <TabsTrigger value="pending" className="gap-2">
                      Pendientes
                      <Badge variant="secondary">{pendingTasks.length}</Badge>
                    </TabsTrigger>
                    <TabsTrigger value="completed" className="gap-2 flex flex-row">
                      Completadas
                      <Badge variant="secondary">{completedTasks.length}</Badge>
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="all" className="">
                  {toDoList.map((toDo) => (
                    <Task
                      key={toDo._id}
                      toDo={toDo}
                      onChangeCheckbox={() => updateCompletedToDo({ id: toDo._id })}
                      onDelete={() => removeTask({ id: toDo._id })}
                      onChangeInputDescription={(_id, description) =>
                        updateToDo({ id: _id as Id<"tasks">, description })
                      }
                      onChangeInputTitle={(_id, title) =>
                        updateToDo({ id: _id as Id<"tasks">, title })
                      }
                    />
                  ))}
                </TabsContent>

                <TabsContent value="pending" className="space-y-4">
                  {pendingTasks.length === 0 ? (
                    <Card>
                      <CardContent className="py-12 text-center">
                        <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
                        <p className="text-muted-foreground">
                          ¡Genial! No tienes tareas pendientes
                        </p>
                      </CardContent>
                    </Card>
                  ) : (
                    pendingTasks.map((toDo) => (
                      <Task
                        key={toDo._id}
                        toDo={toDo}
                        onChangeCheckbox={() => updateCompletedToDo({ id: toDo._id })}
                        onDelete={() => removeTask({ id: toDo._id })}
                        onChangeInputDescription={(_id, description) =>
                          updateToDo({ id: _id as Id<"tasks">, description })
                        }
                        onChangeInputTitle={(_id, title) =>
                          updateToDo({ id: _id as Id<"tasks">, title })
                        }
                      />
                    ))
                  )}
                </TabsContent>

                <TabsContent value="completed" className="space-y-4">
                  {completedTasks.length === 0 ? (
                    <Card>
                      <CardContent className="py-12 text-center">
                        <Circle className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                        <p className="text-muted-foreground">
                          Aún no has completado ninguna tarea
                        </p>
                      </CardContent>
                    </Card>
                  ) : (
                    completedTasks.map((toDo) => (
                      <Task
                        key={toDo._id}
                        toDo={toDo}
                        onChangeCheckbox={() => updateCompletedToDo({ id: toDo._id })}
                        onDelete={() => removeTask({ id: toDo._id })}
                        onChangeInputDescription={(_id, description) =>
                          updateToDo({ id: _id as Id<"tasks">, description })
                        }
                        onChangeInputTitle={(_id, title) =>
                          updateToDo({ id: _id as Id<"tasks">, title })
                        }
                      />
                    ))
                  )}
                </TabsContent>
              </Tabs>
            )}
          </div>
        </div>
      </div>
    </>


  )
}