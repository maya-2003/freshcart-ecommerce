import { Button, Input } from '@heroui/react';
import axios from 'axios';
import { useFormik } from 'formik';
import React, { useState } from 'react'
import { useParams } from 'react-router-dom';
import * as Yup from "yup"

export default function Address() {
    const{cartId}=useParams()
    const[isLoading, setIsLoading]=useState(false);

    const initialValues= {
            details: "",
            phone: "",
            city: "",

    }

    function checkout() {
        setIsLoading(true)
        axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`, {
            "shippingAddress": values
        }, {
            headers: {
                token: localStorage.getItem("token")
            },
            params: {
                url: "http://localhost:5173"
            }
        }).then(({ data }) => {
            location.href = data.session.url;
        }).finally(() => {
            setIsLoading(false)
        })
    }

    const validationSchema = Yup.object({
        details: Yup.string().required("Details are required"),
        city: Yup.string().required("City is required"),
        phone: Yup.string().required("Phone is required").matches(/^\+20\d{10}$/, "Phone number must start with +20 followed by exactly 10 digits")
    })


    const { handleSubmit, values, handleChange, errors, handleBlur, touched } = useFormik({
        initialValues: initialValues,
        onSubmit: checkout,
        validationSchema: validationSchema,
    })

    return (
        <div className="my-10">
            <form onSubmit={handleSubmit}>
                <div className="w-2/3 mx-auto grid grid-cols-2 gap-4">
                    <Input onBlur={handleBlur} onChange={handleChange} value={values.details} name='details' variant="bordered" className="col-span-2" label="Details" type="text" />
                    {touched.details && errors.details && <p>{errors.details}</p>}
                    <Input onBlur={handleBlur} onChange={handleChange} value={values.city} name='city' variant="bordered" className="col-span-2" label="City" type="text" />
                    {touched.city && errors.city && <p>{errors.city}</p>}
                    <Input onBlur={handleBlur} onChange={handleChange} value={values.phone} name='phone' variant="bordered" className="col-span-2" label="Phone" type="tel" />
                    {touched.phone && errors.phone && <p>{errors.phone}</p>}
                    <Button isLoading={isLoading} type='submit' className='col-span-2' color="success">Place Order</Button>
                </div>
            </form>
        </div>
    )
}
