import React from 'react'
import { Button } from "@heroui/react";
import { Link } from 'react-router-dom';
import axios from "axios";
import { Bounce, toast } from 'react-toastify';
import { addProductToCart } from '../../Services/cartService';

export default function Product({ product }) {

    return (
        <div className="glass-card group relative flex flex-col justify-between mx-auto w-full transform overflow-hidden rounded-2xl cursor-pointer">
            <Link to={"/product/" + product._id} className="flex-grow flex flex-col">
                <div className='relative overflow-hidden aspect-square p-4 bg-white dark:bg-slate-800/50 flex items-center justify-center'>
                    <img className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-110" src={product.imageCover} alt={product.title} />
                    
                    {product.priceAfterDiscount && (
                        <div className="absolute top-3 left-3 bg-red-500/90 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-md shadow-lg">
                            {(100 - (product.priceAfterDiscount * 100 / product.price)).toFixed(0)}% OFF
                        </div>
                    )}
                </div>

                <div className="p-5 flex flex-col flex-grow justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 line-clamp-1 transition-colors group-hover:text-brand-500">{product.title}</h2>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{product.description}</p>
                    </div>
                    
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                            <span className="text-xl font-bold text-slate-900 dark:text-white">
                                ${product.priceAfterDiscount ? product.priceAfterDiscount : product.price}
                            </span>
                            {product.priceAfterDiscount && (
                                <span className="text-sm font-medium text-slate-400 line-through">
                                    ${product.price}
                                </span>
                            )}
                        </div>
                        <div className="flex items-center text-amber-400 text-sm mt-1">
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-regular fa-star-half-stroke"></i>
                            <span className="text-slate-400 text-xs ml-1">(4.5)</span>
                        </div>
                    </div>
                </div>
            </Link>
            
            <div className="px-5 pb-5 pt-2">
                <Button 
                    onPress={() => addProductToCart(product._id)} 
                    className="w-full bg-brand-500 hover:bg-brand-600 text-white shadow-brand-500/30 shadow-lg font-medium transition-transform active:scale-95" 
                    endContent={<i className="fa-solid fa-cart-shopping transition-transform group-hover:translate-x-1"></i>}
                >
                    Add to Cart
                </Button>
            </div>
        </div>
    )
}
