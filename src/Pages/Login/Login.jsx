import React, { useContext, useState } from 'react'
import { Input } from "@heroui/react";
import { Button } from "@heroui/react";
import { useFormik } from 'formik';
import * as Yup from "yup";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { authContext } from '../../Contexts/AuthContext';

export default function Login() {
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(false);
    const {setIsLoggedIn}=useContext(authContext)
    const initialValues = {
        email: "",
        password: "",

    }

    const onSubmit = async () => {
        setIsLoading(true);
        const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", values
        );
        console.log(data);
        setIsLoading(false);
        if(data.message == "success"){
            localStorage.setItem("token", data.token);
            setIsLoggedIn(true);
            navigate(location.pathname == "/login" ? "/" : location.pathname);
        }
    };

    const validationSchema = Yup.object({
        email: Yup.string().required("Email is required"),
        password: Yup.string().required().matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, "Minimum eight characters, at least one letter and one number"),
    })


    const { handleSubmit, values, handleChange, errors, handleBlur, touched } = useFormik({
        initialValues: initialValues,
        onSubmit: onSubmit,
        validationSchema: validationSchema,
    })
    return (
        <div className="my-10">
            <form onSubmit={handleSubmit}>
                <div className="w-2/3 mx-auto grid grid-cols-2 gap-4">
                    <Input onBlur={handleBlur} onChange={handleChange} value={values.email} name='email' variant="bordered" className="col-span-2" label="Email" type="email" />
                    {touched.email && errors.email && <p>{errors.email}</p>}
                    <Input onBlur={handleBlur} onChange={handleChange} value={values.password} name='password' variant="bordered" className="col-span-2" label="Password" type="password" />
                    {touched.password && errors.password && <p>{errors.password}</p>}
                    <Button isLoading={isLoading} type='submit' className='col-span-2' color="primary">Login</Button>
                </div>
            </form>
        </div>
    )
}
