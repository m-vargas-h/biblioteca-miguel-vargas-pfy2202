import { Link } from 'react-router'
import MenuPrincipal from './MenuPrincipal'

function Header() {
    return (
        <header className="bg-marca-700 shadow-md">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
                    <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
                        <path d="M16 9c-3-2-7-2.5-11-2v17c4-.5 8 0 11 2 3-2 7-2.5 11-2V7c-4-.5-8 0-11 2Zm0 0v17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
                    </svg>
                    Lecturas para Todos
                </Link>
                <MenuPrincipal />
            </div>
        </header>
    )
}

export default Header
