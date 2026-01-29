import { submitOrder } from "@/actions/submit-order-action"
import { useStore } from "@/src/store"
import { useEffect } from "react"
import { useFormState } from "react-dom"
import { toast } from "react-toastify"

export default function SubmitOrderForm() {
    const total = useStore(state=>state.total)
    const coupon = useStore(state=>state.coupon.name)
    const contents = useStore(state=>state.contents)
    const clearOrder = useStore(state=>state.clearOrder)

    const order = {
        total,
        coupon,
        contents
    }

    const submitOrderWithData = submitOrder.bind(null,order)

    const [state, dispatch] = useFormState(submitOrderWithData,{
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
            clearOrder()
        }
    },[state])
    return (
        <form action={dispatch}>
            <input 
                type="submit"
                className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white uppercase cursor-pointer font-bold p-3"
                value="Confirmar Compra"
            />
        </form>
    )
}
