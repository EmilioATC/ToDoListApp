"use client"

import * as React from "react"
import Link from "next/link"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useAuth } from "@clerk/nextjs"
import { ThemeToggle } from "./theme/theme-toggle"
import UserProfileButton from "./user-profile-button"
import AuthButtons from "./auth-button"
import { Check, Menu } from "lucide-react"
import { useUserStore } from "@/app/stores/usuarioStore"

export function Header() {
  const { isSignedIn } = useAuth()
  const rol  = useUserStore((state) => state.role);
  const [isOpen, setIsOpen] = React.useState(false)

  const navigation = [
    { name: "Inicio", href: "/" },
    { name: "Tareas", href: "/tasks" },
    ...(rol === "admin" || rol === "superadmin" ? [{ name: "Usuarios", href: "/users" }] : []),
  ]

  return (
    <header className=" top-0 z-50  w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className=" flex h-16 items-center justify-between px-4 ">
        {/* Logo */}
        <Link href="/" className="flex justify-start items-center gap-2 transition-opacity hover:opacity-80">
          <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center">
            <Check className="w-5 h-5 text-background" />
          </div>
          <span className="text-xl font-bold">TaskFlow</span>
        </Link>

        {/* Desktop Navigation */}
        {isSignedIn ?
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navigation.map((item) => (
              <NavigationMenuItem key={item.name}>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link 
                    href={item.href}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu> : <></>}

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3 justify-end pr-0">
          {isSignedIn ? <UserProfileButton /> : <AuthButtons />}
          <ThemeToggle />
        </div>

        {/* Mobile Menu */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-75 sm:w-100">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-foreground rounded-md flex items-center justify-center">
                    <Check className="w-4 h-4 text-background" />
                  </div>
                  TaskFlow
                </SheetTitle>
              </SheetHeader>
              
              <div className="flex flex-col gap-4 mt-8">
                {/* Mobile Navigation Links */}
                <nav className="flex flex-col gap-2">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded-md hover:bg-muted"
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>

                {/* Mobile Auth Section */}
                <div className="border-t pt-3">
                  {isSignedIn ? (
                    <div className="px-3">
                      <UserProfileButton />
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2 px-3">
                      <AuthButtons />
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}