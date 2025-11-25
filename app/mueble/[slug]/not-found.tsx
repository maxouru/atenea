import Link from "next/link";
import { Button } from "@nextui-org/react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="font-display text-6xl font-bold text-black">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800">
          Producto no encontrado
        </h2>
        <p className="text-gray-600">
          Lo sentimos, el producto que buscas no existe o fue eliminado.
        </p>
        <div className="flex gap-4 justify-center">
          <Button as={Link} href="/muebles" className="bg-black text-white">
            Ver Catálogo
          </Button>
          <Button as={Link} href="/" variant="bordered" className="border-black text-black">
            Ir al Inicio
          </Button>
        </div>
      </div>
    </div>
  );
}


