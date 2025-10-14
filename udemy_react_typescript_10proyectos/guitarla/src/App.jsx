/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react'
import Header from "./components/Header"
import Guitar from "./components/Guitar"
import {db} from "./data/db"

function App() {

    const initialCart = () => {
        const localStorageCart = localStorage.getItem('cart')
        return localStorageCart ? [...JSON.parse(localStorageCart)]: []
        // return localStorageCart ? [] : JSON.parse(localStorageCart)
    }

    const [data] = useState(db)
    const [cart, setCart] = useState(initialCart)

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])

    function addtoCart(item) {
        // const itemExist = carrito.find((guitar) => guitar.id === item.id)
        const itemExist = cart.findIndex((guitar) => guitar.id === item.id)
        // if(itemExist !== -1) {
        if(itemExist >= 0) {
            if(cart[itemExist].quantity >= 10) return;                 
            const updatatedCart = [...cart]
            updatatedCart[itemExist].quantity++
            setCart(updatatedCart)
        }else {
            item.quantity = 1
            setCart([...cart, item])
        }
        // saveLocalStorage()
        // setCart((prevCarrito) => [...prevCarrito, item])
    }

    function removeFromCart(id) {
        setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
    }

    function decrementQuantity(id) {
        const updatedCart = cart.map(item => {
            if(item.id === id && item.quantity > 1) {
                return {
                    ...item,
                    quantity: item.quantity - 1
                }
            }
            return item
        })
        setCart(updatedCart)
    }

    function incrementQuantity(id) {
        const updatedCart = cart.map(item => {
            if(item.id === id && item.quantity < 10) {
            return {
                ...item,
                quantity: item.quantity + 1
            }
        }
        return item
        })
        setCart(updatedCart)
    }


    function clearCart() { //e?
        setCart([])
    }

    // function saveLocalStorage() {
    //     localStorage.setItem('cart', JSON.stringify(cart))
    // }

    return (
        <>

        <Header
        cart = {cart}
        removeFromCart={removeFromCart}
        decrementQuantity={decrementQuantity}
        incrementQuantity={incrementQuantity}
        clearCart={clearCart}
        />

        <main className="container-xl mt-5">
            <h2 className="text-center">Nuestra Colección</h2>

            <div className="row mt-5">
                {data.map((guitar) => (
                    <Guitar
                        key={guitar.id}
                        guitar={guitar}
                        setCart={setCart}
                        addtoCart={addtoCart}
                    />
                ))}
            </div>
        </main>


        <footer className="bg-dark mt-5 py-5">
            <div className="container-xl">
                <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
            </div>
        </footer>
        </>
    )
}

export default App
