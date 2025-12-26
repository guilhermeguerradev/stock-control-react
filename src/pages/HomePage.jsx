import { Link } from "react-router-dom"
import useStock from "../hooks/StockContext"

export default function HomePage() {


    const { items } = useStock()


    const diversity = items.length
    const inventoryTotal = items.reduce((sum, item) => +sum + +item.quantity, 0)


    
    const today = new Date()
    const limitDate = new Date()
    limitDate.setDate(limitDate.getDate() - 10)
    const recentItems = items.filter((item) => {
        const createdAt = new Date(item.createdAt)
        return createdAt <= limitDate
    })
    const recentTotal = recentItems.length


    const lowQuantityItems = items.filter((item) => item.quantity < 10)
    const lowQuantityTotal = lowQuantityItems.length


    return (
        <>
            <h2>Dashboard</h2>

            <div className="row">
                <div className="card">
                    <h2>Diversidade de items</h2>
                    <h2>{diversity}</h2>
                </div>

                <div className="card">
                    <h2>Inventário Total</h2>
                    <h2>{inventoryTotal}</h2>
                </div>

                <div className="card">
                    <h2>Itens Recentes</h2>
                    <h2>{recentTotal}</h2>
                </div>

                <div className="card">
                    <h2>Itens Acabando</h2>
                    <h2>{lowQuantityTotal}</h2>
                </div>
            </div>

            <div className="row">
                <div className="recent">
                    <table>
                        <thead>
                            <tr>
                                <th>Itens Recentes</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentItems.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td><Link to={`/items/${item.id}`}><button>Ver</button></Link></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="low">
                    <table>
                        <thead>
                            <tr>
                                <th>Itens acabando</th>
                                <th>Qtd.</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                             {lowQuantityItems.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td>{item.quantity}</td>
                                    <td><Link to={`/items/${item.id}`}><button>Ver</button></Link></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}