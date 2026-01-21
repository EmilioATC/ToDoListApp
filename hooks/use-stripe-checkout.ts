import { useState } from 'react';
import { useUserStore } from '@/app/stores/usuarioStore';

export function useStripeCheckout() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const clerkId = useUserStore((state) => state.clerkId);
  const email = useUserStore((state) => state.email);

  const createCheckoutSession = async (priceId: string) => {
    setLoading(true);
    setError(null);

    try {
      if (!clerkId) {
        throw new Error('User not authenticated');
      }

      const response = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId,
          clerkId,
          email
        }),
      });

      if (!response.ok) {
        throw new Error('Error creating checkout session');
      }

      const data = await response.json();

      // Redirigir a Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An error occurred';
      setError(message);
      console.error('Checkout error:', err);
    } finally {
      setLoading(false);
    }
  };

  return { createCheckoutSession, loading, error };
}
