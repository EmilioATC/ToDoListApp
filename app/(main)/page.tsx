import React from 'react';
import { Check, Zap, Lock, CreditCard, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  const features = [
    {
      icon: <CheckCircle2 className="w-6 h-6" />,
      title: "Gestión Inteligente",
      description: "Organiza tus tareas de manera eficiente con una interfaz intuitiva y poderosa."
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Seguridad Total",
      description: "Autenticación robusta que protege tus datos y mantiene tu información privada."
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: "Planes Flexibles",
      description: "Opciones de pago adaptadas a tus necesidades, desde gratuito hasta premium."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Rendimiento Óptimo",
      description: "Tecnología moderna que garantiza velocidad y sincronización en tiempo real."
    }
  ];

  const benefits = [
    "Sincronización automática en todos tus dispositivos",
    "Interfaz limpia y sin distracciones",
    "Notificaciones inteligentes",
    "Colaboración en equipo",
    "Estadísticas de productividad",
    "Soporte prioritario"
  ];

  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-block">
            <div className="bg-muted px-4 py-2 rounded-full text-sm font-medium mb-6">
              🚀 La productividad redefinida
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Organiza tu vida.
            <span className="block mt-2 bg-linear-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              Logra más cada día.
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            La herramienta definitiva para gestionar tus tareas, proyectos y objetivos.
            Simple, potente y diseñada para maximizar tu productividad.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button size="lg" className="text-base px-8">
              Empezar gratis
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8">
              Ver demo
            </Button>
          </div>

          <div className="pt-8 flex justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Sin tarjeta de crédito</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Configuración en 2 minutos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 border-t bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Todo lo que necesitas
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Herramientas profesionales para una gestión de tareas sin complicaciones
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-foreground/20 transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-foreground text-background rounded-lg flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 border-t">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Diseñado para impulsar tu productividad
              </h2>
              <p className="text-muted-foreground mb-8">
                Cada característica ha sido cuidadosamente desarrollada para ayudarte a 
                mantener el enfoque en lo que realmente importa.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-foreground flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-background" />
                    </div>
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-linear-to-br from-muted to-muted/50 rounded-2xl border-2 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-foreground rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-10 h-10 text-background" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Visualización de tu espacio de trabajo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold">
              Comienza a organizarte hoy
            </h2>
            <p className="text-lg opacity-90">
              Únete a miles de usuarios que ya están mejorando su productividad
            </p>
            <div className="pt-4">
              <Button size="lg" variant="secondary" className="text-base px-8">
                Crear cuenta gratuita
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-foreground rounded flex items-center justify-center">
                  <Check className="w-4 h-4 text-background" />
                </div>
                <span className="font-bold">TaskFlow</span>
              </div>
              <p className="text-sm text-muted-foreground">
                La mejor manera de organizar tu vida y aumentar tu productividad.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Producto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Características</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Precios</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Actualizaciones</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Sobre nosotros</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Términos</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 TaskFlow. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}