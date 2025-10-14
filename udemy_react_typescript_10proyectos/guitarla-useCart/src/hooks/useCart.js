import { useState, useEffect, useMemo } from 'react'
import {db} from "../data/db"

const useCart = () => {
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

    // State derivado
    const isEmpty = useMemo(() => cart.length === 0, [cart])
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.quantity*item.price),0), [cart])

    return {
        data,
        cart,
        addtoCart,
        removeFromCart,
        decrementQuantity,
        incrementQuantity,
        clearCart,
        isEmpty,
        cartTotal,
    }
}

export default useCart