import ProductsTable from "@/components/products/ProductsTable";
import Heading from "@/components/ui/Heading";
import Pagination from "@/components/ui/Pagination";
import { ProductsResponseSchema } from "@/src/schema";
import { isValidPage } from "@/src/utils";
import Link from "next/link";
import { redirect } from "next/navigation";

async function getProducts(limit: number,offset: number){
    const url = `${process.env.BACKEND_URL}/products?limit=${limit}&offset=${offset}`
    const req = await fetch(url)
    const json = await req.json()
    const data = ProductsResponseSchema.parse(json)
    return {
        products: data.products,
        total: data.total
    }
}

type SearchParams = Promise<{page: string}>

export default async function ProductsPage({searchParams} : {searchParams: SearchParams}) {
    const {page} = await searchParams
    if(!isValidPage(+page)) redirect("/admin/products?page=1")
    const limit = 10
    const offset = (+page - 1) * limit 
    const {products,total} = await getProducts(limit,offset)
    const totalPages = Math.ceil(total/limit)
    if(+page > totalPages) redirect(`/admin/products?page=${totalPages}`)
    return (
        <>
            <Link
                href={"/admin/products/new"}
                className="rounded bg-green-400 font-bold py-2 px-10"
            >Nuevo Producto</Link>
            <Heading>Administrar Productos</Heading>
            <ProductsTable 
                products={products}
            />
            <Pagination 
                page={+page}
                total={totalPages}
                url="/admin/products"
            />
        </>
    )
}
