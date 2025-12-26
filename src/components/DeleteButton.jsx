import { useNavigate } from "react-router-dom";
import useStock from "../hooks/StockContext";
import PropTypes from "prop-types";

DeleteButton.prototype = {
  itemId: PropTypes.number.isRequired,
  itemName: PropTypes.string.isRequired
}

export default function DeleteButton({itemId, itemName}) {


    const {deleteItem} = useStock()
    const navigate = useNavigate()

    const handleDelete = () => {
        if (confirm(`Confirma exclusão do item ${itemName}`))
            deleteItem(itemId)
            navigate("/items")
    }


  return <button onClick={handleDelete}>Excluir</button>;
}
