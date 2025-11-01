/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from "react";
import { products as productsData} from "./data";
import ProductCart from "./ProductCart";

export type IProductCartHandler = (prop: number) => void;


const ProductList = ({ setCarts }: {setCarts: any}) => {
    const manipulatedProduct = productsData.map(product => {
        return{
            ...product,
            isFavorite: false,
        }
    })
    const [products, setProducts] = useState(manipulatedProduct)
    
    const productCartHandler: IProductCartHandler = (prop:number) => {
        const isProductExists = products.find(product => product.id === prop);
        if(!isProductExists) return;
        const updatedProducts = products.map(products => {
            if(products.id === isProductExists.id){
                return {
                    ...products,
                    isFavorite: !products.isFavorite
                }
            }
            return products;
        })
        setProducts(updatedProducts);
    };
    
    return  (
        <div className="w-[calc(100%-220px)] ml-auto grid grid-cols-5 gap-2 overflow-y-scroll p-2">
            {products.map(product => <ProductCart setProducts={productCartHandler} key={product.id} product={product} setCarts={setCarts} />)}
        </div>
    );
}

export default ProductList;