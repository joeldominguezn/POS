"use server"

import { ErrorResponseSchema, OrderSchema, SuccessResponseSchema } from "@/src/schema"
import { revalidateTag } from "next/cache"

type ActionProps = {
    errors: string[]
    success: string
}

export async function submitOrder(data: unknown,prevState: ActionProps){
    const order = OrderSchema.parse(data)
    const url = `${process.env.BACKEND_URL}/transactions`
    const req = await fetch(url,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({...order})
    })
    const json = await req.json()
    if(!req.ok){
        const errors = ErrorResponseSchema.parse(json)
        return {
            errors: errors.message,
            success: ""
        }
    }
    const success = SuccessResponseSchema.parse(json)
    revalidateTag("products-by-category")
    return {
        errors: [],
        success: success.message
    }
}