import Link from "next/link"

type PaginationProps = {
    page: number
    total: number
    url: string
}
export default function Pagination({page, total, url}: PaginationProps) {
    const pages = Array.from({length:total},(_,k)=>k+1)
    return (
        <nav className="flex justify-center py-10">
            {page>1 && 
                <Link
                    href={`${url}?page=${page-1}`}
                    className="px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0"
                >&laquo;</Link>
            }
            {pages.map(n => (
                <Link
                    key={n}
                    href={`${url}?page=${n}`}
                    className={`${n === page && 'font-black text-indigo-600'} px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0`}
                >{n}</Link>
            ))}
            {page<total && 
                <Link
                    href={`${url}?page=${page+1}`}
                    className="px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0"
                >&raquo;</Link>
            }
        </nav>
    )
}
