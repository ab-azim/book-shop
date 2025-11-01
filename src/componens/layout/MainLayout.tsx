
import { useState } from "react";
import ProductList from "../../features/product/ProductList";
import Footer from "./Footer";
import Header from "./Header";
import LeftSidebar from "./LeftSidebar";
import type { IProduct } from "../../features/product/data";
import type { ICart } from "../../interfaces/interface";

export type ISetCartQuantity = (prop1:number, id:number) => void;

function MainLayout() {

    const [carts, setCarts] = useState<ICart[]>([]);
    const totalPrice = carts.reduce((total:number, cart) => {
        return total + cart.price;
    }, 0)

    const quantityHandler = (prop1:number, id:number) => {
        const isCartExists = carts.find(cart => cart.id === id)
        if (!isCartExists) return;
        if(prop1 < 1) return;
        const updatedCarts = carts.map(cart => {
            if(cart.id === isCartExists.id){
                return{
                    ...cart,
                    quantity: prop1
                }
            }
            return cart
        })
        setCarts( updatedCarts )
    }
    const handleSetCarts = (cart: IProduct) => {

        const newCart: ICart = {
            id: cart.id,
            name: cart.name,
            price: cart.price,
            quantity: 1,
            total () {
                return this.price * this.quantity;
            }
        }
console.log(newCart);

const isCartItemExists = carts.find(item => item.id === newCart.id);
        if (!isCartItemExists) {
            
                    setCarts([
                        ...carts,
                        newCart
                    ]);
                }
    }
    
    return (
        <>
            <Header setCarts={quantityHandler} carts={carts} totalPrice={totalPrice} />
            <div className="">
                <div className="flex relative h-[calc(100vh-100px)]">
                    <LeftSidebar />
                    <ProductList setCarts={handleSetCarts}></ProductList>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default MainLayout;