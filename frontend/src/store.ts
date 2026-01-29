import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { Coupon, CouponResponseSchema, Product, ShoppingCart } from "./schema";

interface Store {
    total:number
    discount:number
    contents: ShoppingCart
    coupon: Coupon
    addToCart: (product: Product) => void
    updateQuantity: (id: Product["id"],quantity: number) => void
    removeFromCart: (id: Product["id"]) => void
    calculateTotal: () => void
    applyCoupon: (name: string) => Promise<void>
    applyDiscount: ()=>void
    clearOrder: ()=>void
}
const initialState = {
    total:0,

    discount:0,

    contents: [],

    coupon: {
        percentage: 0,
        name: "",
        message: ""
    },
}
export const useStore = create<Store>()(devtools((set,get) => ({
    ...initialState,
    addToCart:(product) => {
        const {id: productId, categoryId, ...data} = product
        let contents: ShoppingCart = []
        const duplicateds = get().contents.findIndex(item => item.productId === productId)
        if(duplicateds >= 0){
            if(get().contents[duplicateds].quantity > get().contents[duplicateds].inventory) return
            contents = get().contents.map(item => item.productId === productId? {
                ...item,
                quantity: item.quantity + 1
            }:item)
        }else {
            contents = [...get().contents,{
                ...data,
                quantity:1,
                productId
            }]
        }
        set(()=>({
            contents
        }))
        get().calculateTotal()
    },

    updateQuantity: (id,quantity) => {
        set(state=>({
            contents: state.contents.map(item => item.productId === id?{...item,quantity}:item)
        }))
        get().calculateTotal()
    },

    removeFromCart: (id) => {
        set(state=>({
            contents: state.contents.filter(item => item.productId !== id)
        }))
        get().calculateTotal()
        if(!get().contents.length){
            get().clearOrder()
        }
    },

    calculateTotal: () => {
        set(state=>({
            total: state.contents.reduce((total,item) => total + (item.quantity * item.price),0)
        }))
        if(get().coupon.percentage){
            get().applyDiscount()
        }
    },
    applyCoupon: async (name: string) => {
        //aplicar cupon
        const req = await fetch("/coupons/api",{
            method:"POST",
            body: JSON.stringify({
                name
            })
        })
        const json = await req.json()
        const coupon = CouponResponseSchema.parse(json)

        set(()=>({
            coupon
        }))
        if(coupon.percentage){
            get().applyDiscount()
        }
    },
    applyDiscount: () => {
        const subtotal = get().contents.reduce((total,item) => total + (item.quantity * item.price),0)
        const discount = (get().coupon.percentage / 100) * subtotal
        const total = subtotal - discount
        set(()=>({
            discount,
            total
        }))
    },
    clearOrder: () => {
        set(()=>({
            ...initialState
        }))
    }
})))