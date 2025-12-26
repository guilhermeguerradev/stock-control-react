import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./pages/RootLayout";
import Layout from "./pages/items/Layout";
import ListItems from "./pages/items/ListItems";
import CreateItem from "./pages/items/CreateItem";
import ShowItem from "./pages/items/ShowItem";
import UpdateItem from "./pages/items/UpdateItem";
import Home from "./pages/HomePage";

const router = createBrowserRouter([
    {
        path:"/",
        element: <RootLayout/>,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "items",
                element: <Layout/>,
                children: [
                    { index: true, element: <ListItems/>},
                    { path: "new", element: <CreateItem/>},
                    { path: ":id", element: <ShowItem/>},
                    { path: ":id/update", element: <UpdateItem/>}
                ]
            }
        ]
    }
])

export default router