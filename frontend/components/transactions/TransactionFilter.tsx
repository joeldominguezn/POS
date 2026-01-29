"use client"

import { useState } from "react"
import { format } from "date-fns"
import "react-calendar/dist/Calendar.css"
import { useQuery } from "@tanstack/react-query"
import { getSalesByDate } from "@/src/api"
import { PacmanLoader } from "react-spinners"
import TransactionSummary from "./TransactionSummary"
import { formatCurrency } from "@/src/utils"
import dynamic from "next/dynamic"

const Calendar = dynamic(()=> import("react-calendar"),{
    ssr:false
})


type ValuePiece = Date | null
type Value = ValuePiece | [ValuePiece, ValuePiece]

export default function TransactionFilter() {
    const [date, setDate] = useState<Value>(new Date())
    const formattedDate = format(date?.toString() || new Date(), "YYYY-MM-dd")
    const { data, isLoading } = useQuery({
        queryKey: ["sales", formattedDate],
        queryFn: () => getSalesByDate(formattedDate)
    })
    const total = data?.reduce((total,item)=> total + (+item.total),0) ?? 0
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10 relative items-start">
            <div className="lg:sticky lg:top-10">
                <Calendar
                    value={date}
                    onChange={setDate}
                />
                <div className="flex justify-between">
                    <dt className="text-lg text-black font-black">Total del día: </dt>
                    <dd className="text-lg text-black font-black">{formatCurrency(total)}</dd>
                </div>
            </div>
            <div>
                {isLoading &&
                    <div className="flex justify-center items-center mt-10 p-2">
                        <PacmanLoader
                            loading={isLoading}
                        />
                    </div>
                }
                {data && data.length ? (
                    data.map(t => (
                        <TransactionSummary
                            key={t.id}
                            transaction={t}
                        />
                    ))
                ) :
                    <p className="text-lg text-center">No hay ventas disponibles para esta fecha</p>
                }
            </div>
        </div>
    )
}
