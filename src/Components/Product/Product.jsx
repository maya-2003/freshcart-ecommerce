import React from 'react'
import { Button } from "@heroui/react";
import { Link } from 'react-router-dom';
import axios from "axios";
import { Bounce, toast } from 'react-toastify';
import { addProductToCart } from '../../Services/cartService';

export default function Product({ product }) {


    return (
        <div className="flex flex-col justify-between mx-auto pb-4 w-full transform overflow-hidden rounded-lg bg-white dark:bg-slate-800 shadow-md  cursor-pointer hover:shadow-lg">
            <Link to={"/product/" + product._id}>
                <div className='overflow-hidden'>
                    <img className="w-full object-contain object-center duration-300 hover:scale-[103%]" src={product.imageCover} alt="Product Image" />
                </div>

                <div className="p-4">
                    <h2 className="mb-2 text-lg font-medium dark:text-white text-gray-900 line-clamp-1">{product.title}</h2>
                    <p className="mb-2 text-base dark:text-gray-300 text-gray-700 line-clamp-3">{product.description}</p>
                    <div className="flex items-center">

                        <p className="mr-2 text-lg font-semibold text-gray-900 dark:text-white">${product.priceAfterDiscount ? product.priceAfterDiscount : product.price}</p>

                        {
                            product.priceAfterDiscount && (
                                <>
                                    <p className="text-base font-medium text-gray-500 line-through dark:text-gray-300">{product.price}</p>
                                    <p className="ml-auto text-base font-medium text-green-500">{(100 - (product.priceAfterDiscount * 100 / product.price)).toFixed(0)}% OFF
                                    </p>
                                </>
                            )
                        }


                    </div>
                </div>
            </Link>
            <div className="m-4">
                <Button onPress={() => addProductToCart(product._id)} color="success" className="w-full" variant="bordered" endContent={<i className="fa-solid fa-cart-shopping"></i>}>Add to cart</Button>
            </div>

        </div>
    )
}
