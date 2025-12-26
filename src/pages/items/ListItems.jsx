import useStock from "../../hooks/StockContext";
import { Link } from "react-router-dom";
import DeleteButton from "../../components/DeleteButton";
import ItemsTable from "../../components/ItemsTable";

export default function ListItems() {
  const { items } = useStock();

  return (
    <ItemsTable />
  )
}
