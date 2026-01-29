import { editProduct } from "@/actions/edit-product-action"
import { useParams } from "next/navigation"
import { useEffect } from "react"
import { useFormState } from "react-dom"
import { toast } from "react-toastify"

export default function EditProductForm({children}: {children: React.ReactNode}) {
    const {productId} = useParams<{productId: string}>()
    const editProductWithId = editProduct.bind(null,+productId)
    const [state, dispatch] = useFormState(editProductWithId,{
        errors:[],
        success:""
    })
    useEffect(() => {
        if(state.errors){
            state.errors.forEach(e => {
                toast.error(e)
            })
        }
        if(state.success){
            toast.success(state.success)
        }
    },[state])
    return (
        <form 
            action={dispatch}
            className="space-y-10"
        >
            {children}
            <input 
                type="submit" 
                value="Editar Producto"
                className="bg-green-400 rounded font-bold cursor-pointer py-2 w-full"
            />
        </form>
    )
}
