
import '../../App.css'
import { React, useState } from 'react'
import { Box } from '@mui/material'
import MyTextField from '../forms/MyTextField'
import MyPassField from '../forms/MyPassField'
import MyButton from '../forms/MyButton'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import AxiosInstance from '../context/AxiosInstance'
import { useNavigate } from 'react-router-dom'
import MyMessage from '../layout/Message'

const Login = () => {
    const navigate = useNavigate()

    // const {handleSubmit, control} = useForm()
    // ...existing code...
    const { handleSubmit, control } = useForm({
        defaultValues: {
            email: "",
            password: ""
        }
    });
    // ...existing code...

    const [ShowMessage, setShowMessage] = useState(false)

    const submission = (data) => {
        AxiosInstance.post(`login/`, {
            email: data.email,
            password: data.password,
        })

            .then((response) => {
                console.log(response)
                localStorage.setItem('Token', response.data.token)
                navigate(`/home`)
            })
            .catch((error) => {
                setShowMessage(true)
                console.error('Error during login', error)
            })
    }


    return (

        <div className={"myBackground"}>
            {ShowMessage ? <MyMessage text={"El inicio de sesión ha fallado, intente de nuevo por favor"} color={'#fd7f92ff'} /> : null} {/* '#EC5A76' */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>

            <div className="flex flex-col items-center justify-center w-full max-w-90 rounded-xl px-6 py-8 bg-white border border-slate-700 text-sm">
                <h2 className="text-2xl font-semibold">Bienvenido</h2>
                <p className="mt-1">Acceda a su cuenta</p>
                <form onSubmit={handleSubmit(submission)}
                    className="mt-6">
                    <div className='mb-5'>
                        <MyTextField
                            label={"Email"}
                            name={"email"}
                            control={control}
                        />
                    </div>

                    <div className='mt-4 mb-3'>
                        <MyPassField
                            label={"Contraseña"}
                            name={"password"}
                            control={control}

                        />
                    </div>

                    <div className="text-right mt-2 mb-4">
                        {/* <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Forgot password?</a> */}
                        ¿Olvidaste tu Contraseña?
                        <span className="text-indigo-600 hover:text-indigo-500 ml-2">
                            <Link to="/request/password_reset">  Click Aqui </Link>
                        </span>
                    </div>
                    <div className="flex justify-center mt-4">
                        <MyButton
                            label={"Ingresar"}
                            type={"submit"}
                        />
                    </div>

                </form>
            </div>

        </div>
    )

}

export default Login