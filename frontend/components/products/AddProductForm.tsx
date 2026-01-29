"use client"

import { useFormState } from "react-dom"
import ProductForm from "./ProductForm"
import { addProduct } from "@/actions/add-product-action"
import { useEffect, useRef } from "react"
import { toast } from "react-toastify"
import { useRouter } from "next/navigation"

export default function AddProductForm({children} : {children: React.ReactNode}) {
    const [state,dispatch] = useFormState(addProduct,{
        errors:[],
        success:""
    })
    const router = useRouter()
    const ref = useRef<HTMLFormElement>(null)
    useEffect(() => {
        if(state.errors){
            state.errors.forEach(e => {
                toast.error(e)
            })
        }
        if(state.success){
            toast.success(state.success)
            ref.current?.reset()
            router.push("/admin/products?page=1")
        }
    },[state])
    return (
        <form 
            action={dispatch}
            className="space-y-5"
            ref={ref}
        >
            {children}
            <input 
                type="submit" 
                value="Agregar Producto"
                className="bg-green-400 rounded font-bold cursor-pointer py-2 w-full"
            />
        </form>
    )
}
