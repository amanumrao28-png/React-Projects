import { useEffect, useState } from 'react'

const App = () => {
    const [a, setA] = useState(0)
    const [b, setB] = useState(0)

    const aChanging = () => {
        console.log('A is changing')
    }

    const bChanging = () => {
        console.log('B is changing')
    }

    useEffect(() => {
        aChanging()
    }, [a])

    useEffect(() => {
        bChanging()
    }, [b])

    return (
        <div className="m-5 rounded-md bg-slate-300 p-7">
            <div className="flex flex-col items-start gap-4 sm:flex-col sm:items-start sm:justify-start">
                <h1 className="text-xl font-bold text-zinc-900">A is {a}</h1>
                <h1 className="text-xl font-bold text-zinc-900">B is {b}</h1>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
                <button
                    type="button"
                    className="rounded-md bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 active:scale-95"
                    onClick={() => setA(a + 1)}
                >
                    Change A
                </button>
                <button
                    type="button"
                    className="rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 active:scale-95"
                    onClick={() => setB(b + 1)}
                >
                    Change B
                </button>
            </div>
        </div>
    )
}

export default App