import { Link , useParams} from "react-router-dom"
import useStock from "../../hooks/StockContext"
import DeleteButton from "../../components/DeleteButton"


export default function ShowItem() {

    const { getItem } = useStock()
    const { id } = useParams()

    const item = getItem(id)


    return (
        <div className="showItem" >
            <h2>{item.name}</h2>
            <Link to={`/items/${item.id}/update`}><button>Atualizar</button></Link>
            <DeleteButton itemId={item.id} itemName={item.name} />
            <div>
                <span>Categoria: {item.category}</span>
                <span>Quantidade em estoque: {item.quantity}</span>
                <span>Preço: R$ {item.price}</span>
            </div>
            <span>{item.description}</span>
            <div className="dates" >
                <p>Cadastrado em: {item.createdAt.toDateString()}</p>
                <p>Atualizado em: {item.updatedAt.toDateString()}</p>
            </div>
        </div>
    )
}