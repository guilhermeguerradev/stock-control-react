import useStock from "../hooks/StockContext";
import { Link } from "react-router-dom";
import DeleteButton from "./DeleteButton";


export default function ItemsTable() {

    const { items } = useStock()


    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Em Estoque</th>
                    <th>Categoria</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {items.map((item) => (
                    <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.quantity}</td>
                        <td>{item.category}</td>
                        <td>
                            <Link to={`/items/${item.id}`}>
                                <button>Ver</button>
                            </Link>
                            <Link to={`/items/${item.id}/update`}>
                                <button>Atualizar</button>
                            </Link>

                            <DeleteButton itemId={item.id} itemName={item.name} />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}