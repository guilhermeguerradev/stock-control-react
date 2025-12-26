import { useParams } from "react-router-dom";
import ItemForm from "../../components/ItemForm";
import useStock from "../../hooks/StockContext";

export default function UpdateItem() {

    const { getItem } = useStock()
    const { id } = useParams()

    const item = getItem(id)


    return (

        <>
            <h2>Atualizar item - {item.name}</h2>
            <ItemForm itemToUpdate={item} />
        </>
    )
}