"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Button } from "@nextui-org/react";
import { useState } from "react";
import Image from "next/image";
import { SiteConfig, getImageUrl } from "@/lib/api";
import { getWhatsAppUrl } from "@/lib/api";

interface HeaderProps {
  config: SiteConfig | null;
}

export function Header({ config }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const logoUrl = config?.attributes?.logo?.data
    ? getImageUrl(config.attributes.logo.data)
    : "https://via.placeholder.com/40x40?text=Logo";

  const phone = config?.attributes?.telefonoWhatsApp || "";
  const businessName = config?.attributes?.nombreNegocio || "Atenea DecoHogar";

  const menuItems = [
    { name: "Inicio", href: "/" },
    { name: "Catálogo", href: "/muebles" },
    { name: "Contacto", href: "/contacto" },
  ];

  return (
    <Navbar
      onMenuOpenChange={setIsMenuOpen}
      maxWidth="xl"
      className="bg-white border-b border-gray-200"
      isBordered
    >
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          className="sm:hidden"
        />
        <NavbarBrand>
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={logoUrl}
              alt={businessName}
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="font-display text-xl font-bold text-black hidden sm:block">
              {businessName}
            </span>
          </Link>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden sm:flex gap-6" justify="center">
        {menuItems.map((item) => (
          <NavbarItem key={item.href} isActive={pathname === item.href}>
            <Link
              href={item.href}
              className={`${
                pathname === item.href
                  ? "text-black font-semibold"
                  : "text-gray-600 hover:text-black"
              } transition-colors`}
            >
              {item.name}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent justify="end">
        <NavbarItem>
          <Button
            as={Link}
            href={getWhatsAppUrl(
              phone,
              "Hola! Me interesa conocer más sobre sus productos."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black text-white"
            size="sm"
          >
            WhatsApp
          </Button>
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="bg-white">
        {menuItems.map((item) => (
          <NavbarMenuItem key={item.href}>
            <Link
              href={item.href}
              className={`w-full ${
                pathname === item.href
                  ? "text-black font-semibold"
                  : "text-gray-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
}

