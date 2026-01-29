import EditProductForm from "@/components/products/EditProductForm";
import ProductForm from "@/components/products/ProductForm";
import Heading from "@/components/ui/Heading";
import { ProductSchema } from "@/src/schema";
import Link from "next/link";
import { notFound } from "next/navigation";

async function getProduct(id: number){
    const url = `${process.env.BACKEND_URL}/products/${id}`
    const req = await fetch(url)
    if(!req.ok){
        notFound()
    }
    const json = await req.json()
    const product = ProductSchema.parse(json)
    return product
}

type Params = Promise<{productId: string}>

export default async function EditProductPage({params}: {params: Params}) {
    const {productId} = await params
    const product = await getProduct(+productId)
    return (
        <>
            <Link
                href={"/admin/products?page=1"}
                className="rounded bg-green-400 font-bold py-2 px-10"
            >Volver</Link>
            <Heading>Editar Producto: {product.name}</Heading>
            <EditProductForm>
                <ProductForm
                    product={product} 
                />
            </EditProductForm>
        </>
    )
}
