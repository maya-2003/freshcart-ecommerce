import { useQuery } from '@tanstack/react-query'
import axios from 'axios';
import React from 'react'
import LoadingScreen from '../../Components/LoadingScreen/LoadingScreen';

export default function Categories() {

    function getAllCategories() {
        return axios.get("https://ecommerce.routemisr.com/api/v1/categories");
    }


    const { data, isLoading } = useQuery({
        queryKey: ["categories"],
        queryFn: getAllCategories,
        select:(data)=> data.data.data,
        staleTime:3000,
        refetchOnMount:true,
        refetchOnWindowFocus:true,
        refetchOnReconnect:false,
        retry:3,
        retryDelay:5000,

    })
    if(isLoading){
        return <LoadingScreen/>
    }
    return (
        <div>
            <h1>Categories</h1>
            <div className="grid grid-cols-5 gap-3">
                {
                    data?.map((category, index) => {
                        return (
                            <div key={index}>
                                <img src={category.image} alt="" />
                                <h3>{category.name}</h3>
                            </div>
                        );
                    })
                }
            </div>

        </div>
    )
}
