import { Fragment } from "react";
import type { CSSProperties } from "react";
import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
    productName: string;
    quantity: number;
}

const itemsInCart: ItemInCart[] = [
    {productName: 'Producto Uno', quantity:2 },
    {productName: 'Producto Dos', quantity:4 },
    {productName: 'Producto Tres', quantity:6 },
];

function App() {
    return (
        <>
            <h1>Carrito de Compras</h1>
            {
                itemsInCart.map(({productName, quantity}) => (
                    <ItemCounter key={productName} name={productName} quantity={quantity}/>

                ))
            }
            {/* <ItemCounter name='Producto 1' quantity={2}/>
            <ItemCounter name='Producto 2' quantity={3}/>
            <ItemCounter name='Producto 3' quantity={4}/> */}
        </>
    )
}

export default App;