"use client";

import React from 'react';
import { useAction, useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Button } from "./ui/button";
import { Ban, BookOpen, FolderClosed, Pencil, Plus, Shield, Trash } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./dialogues/confirm-dialog";
import { toast } from "sonner";
import { Usuario } from "@/types/usuario";
import { CrudDialog, useCrudDialog } from "./dialog/crud-dialog";
import { UserFormValues, userSchema } from "@/app/schemas/userSchema";
import { useUserStore } from "@/app/stores/usuarioStore";
import CrudFields, { TypeFields } from "./dialog/crud-fields";
import { Badge } from "./ui/badge";
import { LucideIcon } from "lucide-react";

export function TablaUsuarios() {
  const roleConfig: Record<string, { label: string; color: string; icon: LucideIcon; description: string }> = {
    superadmin: {
      label: "Super-Admin",
      color: "bg-yellow-500 text-gray-50",
      icon: Shield,
      description: "Acceso completo sin restricciones",
    },
    admin: {
      label: "Administrador",
      color: "bg-green-600 text-gray-50",
      icon: FolderClosed,
      description: "Acceso administrativo departamental",
    },
    user: {
      label: "Usuario",
      color: "bg-sky-600 text-white",
      icon: BookOpen,
      description: "Acceso de enseñanza y evaluación",
    },
  };
  const personalFields: TypeFields = [
    {
      name: 'nombre',
      label: 'Nombre',
      type: 'text',
      required: true,
      placeholder: 'Nombre del personal'
    },
    {
      name: 'apellido',
      label: 'Apellidos',
      type: 'text',
      required: false,
      placeholder: 'Apellidos'
    },
    {
      name: 'email',
      label: 'Correo',
      type: 'email',
      required: true,
      placeholder: 'correo@escuela.edu.mx',
      disabled: (op) => op === 'view' || op === 'edit'
    },
    {
      name: 'rol',
      label: 'Rol',
      type: 'select',
      required: true,
      options: [
        { value: 'superadmin', label: 'Super-Admin' },
        { value: 'admin', label: 'Administrador' },
        { value: 'user', label: 'Usuario' },
      ],
      placeholder: 'Seleccionar un rol'
    },
    {
      name: 'activo',
      label: 'Activo',
      type: 'boolean',
      required: true,
      helperText: 'Marque para activar el usuario'
    }
  ];

  const {
    isOpen,
    operation,
    data,
    openCreate,
    openEdit,
    openView,
    openDelete,
    close,
  } = useCrudDialog(userSchema, {
    nombre: "",
    apellido: "",
    email: "",
    activo: true,
    rol: "user"
  });

  const usuarios = useQuery(api.functions.usuarios.obtenerUsuarios);

  const createUser = useAction(api.actions["usersActions"].crearUsuarioConClerk);
  const updateUser = useAction(api.actions["usersActions"].actualizarUsuarioConClerk);
  const eliminarUsuario = useAction(api.actions["usersActions"].eliminarUsuario);
  const actualizarEstadoUsuario = useMutation(api.functions.usuarios.actualizarEstadoUsuario);
  const updateUserStore = useUserStore((state) => state.updateUser);

  const [showDialog, setShowDialog] = useState(false)
  const [dialogTitle, setDialogTitle] = useState("")
  const [dialogDescription, setDialogDescription] = useState<React.ReactNode>("")
  const [onConfirmAction, setOnConfirmAction] = useState<() => void>(() => () => { })
  const [isSubmitting, setIsSubmitting] = useState(false);
  const clerkId = useUserStore((state) => state.clerkId)

  if (usuarios === undefined) {
    return <div>Cargando usuarios...</div>;
  }

  const handleCreate = async (data: Record<string, unknown>) => {
    const userData = data as UserFormValues;
    try {
      setIsSubmitting(true);
      const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
      let password = "";
      for (let i = 0, n = charset.length; i < 6; ++i) {
        password += charset.charAt(Math.floor(Math.random() * n));
      }
      const year = new Date().getFullYear()
      const random = Math.floor(Math.random() * 1000)
      const passwordComplet = `${userData.nombre.slice(0, 3)}${userData.apellido.slice(0, 3)}Limon${year}${random}${password}`

      const result = await createUser({
        clerkId: clerkId ?? "",
        nombre: userData.nombre,
        apellido: userData.apellido,
        email: userData.email,
        password: passwordComplet,
        rol: userData.rol,
        activo: userData.activo,
        metadata: {}
      });
      if (result.success) {
        try {
          await fetch("/api/enviar-correo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              nombre: userData.nombre,
              apellido: userData.apellido,
              email: userData.email,
              rol: userData.rol,
              password: passwordComplet,
              id: result.userId
            }),
          });
          toast.success("Correo enviado exitosamente");
        } catch (emailError) {
          toast.error("Ocurrió un error al enviar el correo");
          console.error("Error al enviar el correo:", emailError);
        }
      } else {
        toast.error(result.error);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al crear usuario");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async (data: Record<string, unknown>) => {
    const usuario = data as unknown as Usuario;
    toast("Actualizando usuario...")
    try {
      setIsSubmitting(true);
      if (usuario && usuario.clerkId) {
        const result = await updateUser({
          clerkIdUser: clerkId ?? "",
          usuarioId: usuario._id,
          clerkId: usuario.clerkId,
          nuevosDatosConvex: {
            nombre: usuario.nombre,
            apellido: usuario.apellido,
            email: usuario.email,
            rol: usuario.rol,
            activo: usuario.activo
          },
          nuevosDatosClerk: {
            firstName: usuario.nombre,
            lastName: usuario.apellido,
            emailAddress: usuario.email,
            rol: usuario.rol
          }
        });
        if (result.success) {
          { updateUserStore({ name: `${usuario.nombre} ${usuario.apellido} `, role: usuario.rol }); }
          toast.success(result.message);
          close();
          //router.push("/usuarios");

        } else {
          toast.error(result.error);
        }
      } else {
        toast.error("Error", {
          description: "No se encontró el clerkId del usuario"
        })
      }

    } catch {
      toast.error("Error", {
        description: "Ocurrió un error al guardar la usuario"
      })
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEstado = async (usuario: Usuario) => {
    setDialogTitle(`¿Estás seguro de ${usuario?.activo == true ? "inhabilitar" : "activar"} al usuario ${usuario?.nombre} ${usuario?.apellido} - ${usuario?.rol} ?`)
    setDialogDescription(
      "Esta acción no es permanente."
    )
    if (!usuario) return;
    setOnConfirmAction(() => async () => {
      try {
        await actualizarEstadoUsuario({ usuarioId: usuario._id, activo: !usuario.activo, clerkIdUser: clerkId ?? '' });
        toast.success("Acción realizada exitosamente");
      } catch (error) {
        toast.error("Error", { description: `Ocurrió un error. ${error}` });
      }
      setShowDialog(false)
    })
    setShowDialog(true)
  };

  const handleDelete = async (usuario: Usuario) => {
    try {
      await eliminarUsuario({ usuarioId: usuario._id, clerkId: usuario.clerkId, clerkIdUser: clerkId ?? "" });
      toast.success("Usuario eliminado exitosamente");
    } catch (error) {
      toast.error("Error", { description: `Ocurrió un error al eliminar el usuario. ${error}` });
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Lista de Usuarios</h2>
        <Button onClick={openCreate} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Usuario
        </Button>
      </div>

      <Table>
        <TableCaption>Lista de usuarios registrados</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Nombre Completo</TableHead>
            <TableHead>Correo</TableHead>
            <TableHead>Rol</TableHead>
            <TableHead>Estatus</TableHead>
            <TableHead>Fecha Creación</TableHead>
            <TableHead className="text-center">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {usuarios.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center">
                No hay usuarios registrados
              </TableCell>
            </TableRow>
          ) : (
            usuarios.map((usuario) => (
              <TableRow key={usuario._id}>
                <TableCell
                  className="font-medium cursor-pointer hover:bg-muted/50"
                  onClick={() => openView(usuario)}>
                  {usuario.nombre} {usuario.apellido}
                </TableCell>
                <TableCell>{usuario.email}</TableCell>
                <TableCell>
                  <Badge key={usuario.rol} variant="outline" className={`${roleConfig[usuario.rol]?.color} text-xs flex items-center gap-1`}>
                    {roleConfig[usuario.rol] &&
                      React.createElement(roleConfig[usuario.rol].icon, { className: "h-4 w-4" })
                    }
                  </Badge>
                </TableCell>
                <TableCell>{usuario.activo ? "Activo" : "Inactivo"}</TableCell>
                <TableCell>{new Date(usuario.createdAt).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  <div className="flex flex-row justify-center items-center gap-1">
                    <Button
                      className="cursor-pointer hover:bg-red-600"
                      size="sm"
                      onClick={async () => handleEstado(usuario)}
                    >
                      <Ban />
                    </Button>
                    <Button
                      variant="destructive"
                      className="cursor-pointer hover:bg-black"
                      size="sm"
                      onClick={async () => openDelete(usuario)}
                    >
                      <Trash />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEdit(usuario)}
                      className="h-8 w-8 p-0"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      <ConfirmDialog
        open={showDialog}
        onOpenChange={setShowDialog}
        title={dialogTitle}
        description={dialogDescription}
        onCancel={() => setShowDialog(false)}
        onConfirm={onConfirmAction}
      />
      <CrudDialog
        operation={operation}
        title={
          operation === "create"
            ? "Registrar Nuevo Personal"
            : operation === "edit"
              ? "Actualizar Información del Personal"
              : operation === "view"
                ? "Perfil del Personal"
                : ""
        }
        description={
          operation === "create"
            ? "Proporciona los datos necesarios para integrar a un nuevo miembro al personal de la institución."
            : operation === "edit"
              ? "Realiza ajustes en los datos del personal para mantener la información clara y actualizada."
              : operation === "view"
                ? "Accede a la información completa del personal."
                : undefined
        }
        schema={userSchema}
        data={data}
        isOpen={isOpen}
        defaultValues={{
          nombre: "",
          apellido: "",
          email: "",
          activo: true,
          rol: "user"
        }}
        onOpenChange={close}
        onSubmit={operation === "create" ? handleCreate : handleUpdate}
        onDelete={() => handleDelete(data as unknown as Usuario)}
        deleteConfirmationTitle="¿Desactivar personal?"
        deleteConfirmationDescription="Al desactivar a esta persona, dejará de aparecer como personal activo de la escuela. Su información se conservará y podrá reactivarse más adelante si es necesario."
        isSubmitting={isSubmitting}
        isDeleting={false}
        disableDefaultToasts={false}
      >
        {(form, currentOperation) => {
          return (
            <div className="flex flex-col gap-4">
              <CrudFields
                fields={personalFields}
                operation={currentOperation}
                form={form}
              />


            </div>
          );
        }}
      </CrudDialog>
    </div>
  );
}