// components/UserInitializer.tsx
'use client';

import { useUserStore } from '@/app/stores/usuarioStore';
import { api } from '@/convex/_generated/api';
import { useUser } from '@clerk/nextjs';
import { useQuery } from 'convex/react';
import { useEffect } from 'react';

export function UsuarioInfo() {
  const { user } = useUser();
  const setUser = useUserStore((state) => state.setUser);
  const clearUser = useUserStore((state) => state.clearUser);
  const rolDB = useQuery(api.functions.usuarios.obtenerRolUsuarioPorClerkId, user?.id ? {id: user.id} : 'skip')

  useEffect(() => {
    if (user) {
      const idClerk = user.id
      const name = user.fullName || user.firstName || 'Usuario';
      const rol = typeof user.publicMetadata.rol === 'string' ? user.publicMetadata.rol : rolDB || "user";
      const imageUrl = user.imageUrl;
      const email = user.primaryEmailAddress?.emailAddress || 'sin-email';

      setUser(idClerk, name, rol, imageUrl, email);
    } else {
      clearUser();
    }
  }, [user, setUser, clearUser, rolDB]);

  return null;
}
