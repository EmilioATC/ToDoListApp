import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {

  const body = await req.json();

  try {
    await resend.emails.send({
      from: 'TaskFlow <onboarding@resend.dev>',
      to: body.email,
      subject: "📆 ¡Bienvenido a TaskFlow! Tu cuenta está lista",
      html: `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Bienvenido a TaskFlow</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; background: #f8f9fa; min-height: 100vh;">
      
      <!-- Contenedor principal -->
      <div style="max-width: 680px; margin: 0 auto; padding: 40px 20px;">
      
      <!-- Header con logo y branding -->
      <div style="background: white; border-radius: 16px 16px 0 0; padding: 40px 40px 20px; text-align: center; position: relative; overflow: hidden; border-bottom: 3px solid #18181b;">
        <!-- Decoración de fondo -->
        <div style="position: absolute; top: -50px; right: -50px; width: 100px; height: 100px; background: #18181b; border-radius: 50%; opacity: 0.05;"></div>
        <div style="position: absolute; bottom: -30px; left: -30px; width: 60px; height: 60px; background: #27272a; border-radius: 50%; opacity: 0.05;"></div>
        
        <!-- Logo -->
        <div style="display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 80px; background: #18181b; border-radius: 16px; margin-bottom: 20px; position: relative; box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);">
        <span style="font-size: 48px; line-height: 1; color: white;">✓</span>
        </div>
        
        <h1 style="margin: 0; font-size: 32px; font-weight: 700; color: #18181b;">
        TaskFlow
        </h1>
        <p style="margin: 8px 0 0; color: #71717a; font-size: 16px; font-weight: 500;">
        Organiza tu vida. Logra más cada día.
        </p>
      </div>

      <!-- Contenido principal -->
      <div style="background: white; padding: 40px; position: relative;">
        
        <!-- Saludo personalizado -->
        <div style="text-align: center; margin-bottom: 32px;">
        <div style="display: inline-block; padding: 8px 20px; background: #18181b; border-radius: 25px; margin-bottom: 16px;">
          <span style="color: white; font-weight: 600; font-size: 14px; letter-spacing: 0.5px;">CUENTA ACTIVADA</span>
        </div>
        <h2 style="margin: 0; font-size: 28px; font-weight: 700; color: #18181b; line-height: 1.3;">
          ¡Hola, ${body.nombre || 'Usuario'}! 👋
        </h2>
        <p style="margin: 12px 0 0; color: #71717a; font-size: 18px; line-height: 1.5;">
          Tu cuenta ha sido creada exitosamente. Comienza a organizar tus tareas ahora mismo.
        </p>
        </div>

        <!-- Credenciales de acceso -->
        <div style="background: #fafafa; border: 2px solid #e4e4e7; border-radius: 12px; padding: 24px; margin: 32px 0; position: relative;">
        <div style="position: absolute; top: -12px; left: 24px; background: #18181b; color: white; padding: 4px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; letter-spacing: 0.5px;">
          CREDENCIALES DE ACCESO
        </div>
        
        <div style="margin-top: 8px;">
          <p style="margin: 0 0 16px; color: #3f3f46; font-size: 16px; font-weight: 600;">
          🔐 Tu contraseña temporal:
          </p>
          <div style="background: #18181b; border: 2px solid #27272a; border-radius: 8px; padding: 16px; text-align: center; margin: 16px 0;">
          <code style="color: #ffffff; font-size: 18px; font-weight: 700; letter-spacing: 2px; font-family: 'Courier New', monospace;">
            ${body.password}
          </code>
          </div>
          <p style="margin: 16px 0 0; color: #dc2626; font-size: 14px; font-weight: 600; text-align: center;">
          ⚠️ Por tu seguridad, cambia esta contraseña inmediatamente
          </p>
        </div>
        </div>

        <!-- Características/Beneficios -->
        <div style="margin: 40px 0; padding: 24px; background: #fafafa; border-radius: 12px; border-left: 4px solid #18181b;">
        <h3 style="margin: 0 0 16px; color: #18181b; font-size: 18px; font-weight: 700;">
          ✨ ¿Qué puedes hacer con TaskFlow?
        </h3>
        <div style="display: grid; gap: 12px;">
          <div style="display: flex; align-items: center; color: #3f3f46;">
          <span style="margin-right: 12px; font-size: 16px;">✓</span>
          <span style="font-size: 15px;">Gestiona tus tareas de manera inteligente y eficiente</span>
          </div>
          <div style="display: flex; align-items: center; color: #3f3f46;">
          <span style="margin-right: 12px; font-size: 16px;">🔒</span>
          <span style="font-size: 15px;">Mantén tus datos seguros con autenticación robusta</span>
          </div>
          <div style="display: flex; align-items: center; color: #3f3f46;">
          <span style="margin-right: 12px; font-size: 16px;">⚡</span>
          <span style="font-size: 15px;">Sincronización en tiempo real en todos tus dispositivos</span>
          </div>
          <div style="display: flex; align-items: center; color: #3f3f46;">
          <span style="margin-right: 12px; font-size: 16px;">📊</span>
          <span style="font-size: 15px;">Visualiza tu progreso y estadísticas de productividad</span>
          </div>
        </div>
        </div>

        <!-- Tips rápidos -->
        <div style="background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%); border: 1px solid #e4e4e7; border-radius: 12px; padding: 20px; margin: 24px 0;">
        <h4 style="margin: 0 0 12px; color: #18181b; font-size: 16px; font-weight: 600;">
          💡 Consejos para comenzar:
        </h4>
        <ol style="margin: 0; padding-left: 20px; color: #52525b; font-size: 14px; line-height: 1.8;">
          <li>Crea tu primera tarea usando el formulario principal</li>
          <li>Organiza tus pendientes por prioridad</li>
          <li>Usa las pestañas para filtrar entre tareas completadas y pendientes</li>
          <li>Marca tareas como completadas para llevar el control de tu progreso</li>
        </ol>
        </div>
      </div>

      <!-- Footer -->
      <div style="background: #18181b; border-radius: 0 0 16px 16px; padding: 32px 40px; text-align: center; color: white;">
        <div style="margin-bottom: 20px;">
        <h4 style="margin: 0 0 8px; font-size: 16px; font-weight: 600;">
          ¿Necesitas ayuda?
        </h4>
        <p style="margin: 0; color: #a1a1aa; font-size: 14px;">
          Nuestro equipo de soporte está aquí para ayudarte
        </p>
        </div>
        
        <!-- Links de soporte -->
        <div style="margin: 24px 0; padding: 16px 0; border-top: 1px solid #3f3f46; border-bottom: 1px solid #3f3f46;">
        <a href="#" style="color: #d4d4d8; text-decoration: none; margin: 0 16px; font-size: 14px; font-weight: 500;">📧 Soporte</a>
        <a href="#" style="color: #d4d4d8; text-decoration: none; margin: 0 16px; font-size: 14px; font-weight: 500;">❓ FAQ</a>
        <a href="#" style="color: #d4d4d8; text-decoration: none; margin: 0 16px; font-size: 14px; font-weight: 500;">📱 Contacto</a>
        </div>

        <!-- Copyright -->
        <p style="margin: 16px 0 0; font-size: 12px; color: #71717a; line-height: 1.5;">
        © ${new Date().getFullYear()} <strong>TaskFlow</strong>. Todos los derechos reservados.<br>
        Si no creaste esta cuenta, puedes ignorar este correo de forma segura.
        </p>
      </div>

      <!-- Nota de seguridad -->
      <div style="text-align: center; margin-top: 24px; padding: 16px; background: rgba(24, 24, 27, 0.05); border-radius: 8px; border: 1px solid #e4e4e7;">
        <p style="margin: 0; color: #52525b; font-size: 12px;">
        🔒 Este correo contiene información confidencial. Mantenlo seguro.
        </p>
      </div>
      </div>
    </body>
    </html>
    `,
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ success: false, error: (error as Error).message });
  }
}