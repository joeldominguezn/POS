"use server"
import { ErrorResponseSchema, Product, ProductFormSchema, SuccessResponseSchema } from "@/src/schema"

type ActionProps = {
    errors: string[]
    success: string
}
export async function editProduct(id: Product["id"],prevState: ActionProps,formData: FormData){
    const prodForm = ProductFormSchema.safeParse({
        name: formData.get("name"),
        price: formData.get("price"),
        image: formData.get("image"),
        inventory: formData.get("inventory"),
        categoryId: formData.get("categoryId")
    })
    if(!prodForm.success){
        return {
            errors: prodForm.error.issues.map(i => i.message),
            success: ""
        }
    }
    const url = `${process.env.BACKEND_URL}/products/${id}`
    const req = await fetch(url,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(prodForm.data)
    })
    const json = await req.json()
    if(!req.ok){
        const errors = ErrorResponseSchema.parse(json)
        return {
            errors: errors.message,
            success:""
        }
    }
    const success = SuccessResponseSchema.parse(json)
    return {
        errors: [],
        success: success.message
    }
}