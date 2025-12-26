import { Link, Outlet } from "react-router-dom";

export default function RootLayout() {
    return (
        <>
            <header>
                <Link to="/">REACT STOCK</Link>
                <nav>
                    <Link to="/">Início</Link>
                    <Link to="/items">Items</Link>
                </nav>
            </header>

            <Outlet />
        </>
    )
}