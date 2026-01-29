import TransactionFilter from "@/components/transactions/TransactionFilter";
import Heading from "@/components/ui/Heading";
import { getSalesByDate } from "@/src/api";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { format } from "date-fns";

export default async function SalesPage() {
    const queryClient = new QueryClient()
    const formattedDate = format(new Date(),"YYYY-MM-dd")

    await queryClient.prefetchQuery({
        queryKey: ["sales",formattedDate],
        queryFn: ()=>getSalesByDate(formattedDate)
    })
    return (
        <>
            <Heading>Ventas</Heading>
            <p className="text-lg">En esta sección aparacerán las ventas, utiliza el calendario para filtrar por fecha</p>
            <HydrationBoundary state={dehydrate(queryClient)}>
                <TransactionFilter />
            </HydrationBoundary>
        </>
    )
}
