import { Link, Outlet, useLocation } from "react-router-dom";

export default function Layout() {
    const { pathname } = useLocation()
    
    return (
        <div className="layout-items">
            <h3>Stock Items</h3>
            
            <div className="tabs">
                <Link to={"/items"} className={`tab ${pathname === "/items" ? "active" : ""}`}>Todos os items</Link>
                <Link to={"/items/new"} className={`tab ${pathname === "/items/new" ? "active" : ""}`}>Novo Item</Link>
            </div>

            <Outlet/>
        </div>
    )

}