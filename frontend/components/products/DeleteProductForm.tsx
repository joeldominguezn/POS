import { Product } from "@/src/schema"
import { revalidatePath } from "next/cache"

export default function DeleteProductForm({productId}: {productId: Product["id"]}) {
    const handleDeleteForm = async () => {
        "use server"
        const url = `${process.env.BACKEND_URL}/products/${productId}`
        const req = await fetch(url,{
            method:"DELETE"
        })
        await req.json()
        revalidatePath("/admin/products")
    }
    return (
        <form
            action={handleDeleteForm}
        >
            <input
                type="submit"
                value="Eliminar"
                className="text-red-600 hover:text-red-800 cursor-pointer"
            />
        </form>
    )
}
