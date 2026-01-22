interface Props {
    page: number
    per_page: number
    total: number
    onPageChange: (p: number) => void
}

export function Pagination({ page, per_page, total, onPageChange }: Props) {

    const totalPages = Math.max( 1, Math.ceil(total / per_page))

    const onChange = ( p: number) => {
        const next = Math.max(1, Math.min(totalPages, p))
        if(next !== page) onPageChange(next)
    }

    return (
        <div className="flex items-center justify-center gap-2 my-4 ">
            <button
                onClick={() => onChange(page - 1)}
                disabled={page === 1}
                className="px-3 py-1 rounded border disabled:opacity-50 focus:bg-stone-500"
            >
                Prev
            </button>

            <div className="text-sm">
                Page <strong>{page}</strong> of <strong>{totalPages}</strong>
            </div>

            <button
                onClick={() => onChange(page + 1)}
                disabled={page >= totalPages}
                className="px-3 py-1 rounded border disabled:opacity-50 active:bg-stone-500"
            >
                Next
            </button>
        </div>
    )
}