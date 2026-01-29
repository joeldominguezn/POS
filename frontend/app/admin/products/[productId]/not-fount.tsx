import Heading from "@/components/ui/Heading";
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="text-center">
            <Heading>Producto No Encontrado</Heading>
            <p>Tal vez quieras volver a visitar {""}
                <Link href={"/admin/productos"} className="text-green-400">productos</Link>
            </p>
        </div>
    )
}
