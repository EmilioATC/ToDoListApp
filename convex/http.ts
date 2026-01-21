import { httpRouter } from "convex/server";
import { ActionCtx, httpAction } from "./_generated/server";
import { api, internal } from "./_generated/api";
import { WebhookEvent } from "@clerk/backend";
import { Webhook } from "svix";
import Stripe from "stripe";
import { Id } from "./_generated/dataModel";
import { stripe } from "../lib/stripe";

const http = httpRouter();

http.route({
  path: "/clerk-users-webhook",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    try {
      const event = await validateRequest(request);
      if (!event) {
        console.error("Failed to validate webhook request");
        return new Response("Invalid webhook signature", { status: 401 });
      }

      console.log(`Processing Clerk webhook event: ${event.type}`);

      switch (event.type) {
        case "user.created":
        case "user.updated":
          await ctx.runMutation(internal.functions.usuarios.upsertFromClerk, {
            data: event.data,
          });
          console.log(`Successfully processed ${event.type} for user: ${event.data.id}`);
          break;
        case "user.deleted": {
          const clerkUserId = event.data.id!;
          await ctx.runMutation(internal.functions.usuarios.deleteFromClerk, { clerkUserId });
          console.log(`Successfully deleted user: ${clerkUserId}`);
          break;
        }
        default:
          console.log("Ignored Clerk webhook event", event.type);
      }
      return new Response(null, { status: 200 });
    } catch (error) {
      console.error("Error processing webhook:", error);
      return new Response("Internal server error", { status: 500 });
    }
  }),
});

async function validateRequest(req: Request): Promise<WebhookEvent | null> {
  const payloadString = await req.text();
  const svixHeaders = {
    "svix-id": req.headers.get("svix-id")!,
    "svix-timestamp": req.headers.get("svix-timestamp")!,
    "svix-signature": req.headers.get("svix-signature")!,
  };

  // Verificar que todos los headers necesarios estén presentes
  if (!svixHeaders["svix-id"] || !svixHeaders["svix-timestamp"] || !svixHeaders["svix-signature"]) {
    console.error("Missing required svix headers");
    return null;
  }

  const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET!);
  try {
    return wh.verify(payloadString, svixHeaders) as unknown as WebhookEvent;
  } catch (error) {
    console.error("Error verifying webhook event", error);
    return null;
  }
}

http.route({
  path: "/subscription-webhook",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    try {
      const sig = request.headers.get("stripe-signature");
      if (!sig) {
        return new Response("Falta la firma de Stripe", { status: 400 });
      }

      const body = await request.text();
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
      if (!webhookSecret) {
        throw new Error("STRIPE_WEBHOOK_SECRET no está configurado");
      }

      const event = await stripe.webhooks.constructEventAsync(body, sig, webhookSecret);

      if (!event.data || !event.data.object) {
        console.error("❌ Evento Stripe malformado - falta data.object:", event);
        return new Response("Evento malformado", { status: 400 });
      }

      if (event.type === "checkout.session.completed") {
        
          await handleCheckoutSessionCompleted(ctx, event.data.object);
      } else {   
          console.log(`⚠️ Evento no manejado: ${event.type}`);
      }

      return new Response(JSON.stringify({ received: true }), { status: 200 });
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'type' in error && error.type === "StripeSignatureVerificationError") {
        console.error("❌ Firma Stripe inválida:", error);
        return new Response("Firma inválida", { status: 400 });
      }
      console.error("❌ Error interno procesando webhook:", error);
      return new Response("Internal server error", { status: 500 });
    }
  }),
});

async function handleCheckoutSessionCompleted(ctx: ActionCtx, session: Stripe.Checkout.Session) {
  console.log("✅ checkout.session.completed");
  const { customer, subscription, metadata } = session;
  if ( !metadata?.clerkId || !subscription) {
    console.error("❌ Checkout session incompleta:", { metadata, subscription });
    throw new Error("Faltan datos necesarios en checkout session");
  }

  const user = await ctx.runQuery(api.functions.usuarios.obtenerUsuarioPorClerkId, {
    clerkId: metadata.clerkId,
  });

  const subscriptionDetails = await stripe.subscriptions.retrieve(subscription as string);
  const plan = subscriptionDetails.items.data[0]?.price;

  await ctx.runMutation(internal.functions.subscriptions.saveSubscription, {
    userId: user?._id as Id<"usuarios">,
    stripeCustomerId: customer as string,
    stripeSubscriptionId: subscription as string,
    currency: plan?.currency || "usd",
    plan: plan?.id || "unknown",
    status: subscriptionDetails.status || "inactive",
    currentPeriodStart: subscriptionDetails.created,
    currentPeriodEnd: session.expires_at,
  });
}

export default http;