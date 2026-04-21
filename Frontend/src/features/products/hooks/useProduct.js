import {createProduct,getSellerProduct,getAllProducts,getProductById, addProductVariant} from "../services/product.api.js";
import {useDispatch} from "react-redux";
import { setSellerProducts,setProducts } from "../state/product.slice.js";
import { useCallback } from "react";



export const useProduct=()=>{

    const dispatch=useDispatch();


    const handleCreateProduct = useCallback(async function handleCreateProduct(formData){
        const data= await createProduct(formData);
        return data.product;
    },[]);

    const handleGetSellerProduct = useCallback(async function handleGetSellerProduct(){
        const data= await getSellerProduct();
        dispatch(setSellerProducts(data.products));
        return data.products;
    },[dispatch]);

    const handleGetAllProducts = useCallback(async function handleGetAllProducts(){
        const data= await getAllProducts();
        dispatch(setProducts(data.products));
        return data.products;
    },[dispatch]);

async function handleGetProductById(productId){
    const data= await getProductById(productId);
    return data.product;
}


async function handleAddProductVariant(productId,newProductVariant){
    const data= await addProductVariant(productId,newProductVariant);
    return data.product;
}


    return {
        handleCreateProduct,
        handleGetSellerProduct,
        handleGetAllProducts,
        handleGetProductById,
        handleAddProductVariant
    };
}