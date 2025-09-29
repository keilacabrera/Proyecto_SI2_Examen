import '../../App.css'
import { Box } from '@mui/material'
import MyTextField from '../forms/MyTextField'
import MyPassField from '../forms/MyPassField'
import MyButton from '../forms/MyButton'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import AxiosInstance from '../context/AxiosInstance'
import { useNavigate } from 'react-router-dom'
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"


const Register = () => {

    const navigate = useNavigate()

    const schema = yup
        .object({
            email: yup.string().email('Field expects an email adress').required('Email is a required field'),
            password: yup.string()
                .required('Password is a required field')
                .min(8, 'Password must be at least 8 characters'),


            password2: yup.string().required('Password confirmation is a required field')
                .oneOf([yup.ref('password'), null], 'Passwords must match')

        })

    const { handleSubmit, control } = useForm({ resolver: yupResolver(schema) })

    const submission = (data) => {
        AxiosInstance.post(`register/`, {
            email: data.email,
            password: data.password,
            first_name: data.first_name,
            last_name: data.last_name,
            telefono: data.telefono,
        })

            .then(() => {
                navigate('/residentes')
            }
            )
    }

    return (

        <div className="flex flex-col items-center text-sm">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
            
            <form onSubmit={handleSubmit(submission)}
                className="flex flex-col items-center text-sm">
                <h1 className="text-4xl font-semibold text-center pb-4 mb-4">Registrar nuevo Residente</h1>
                <div className="flex flex-col md:flex-row items-center gap-8 w-[350px] md:w-[700px]">
                    <div className="w-full">
                        <MyTextField
                            label={"Nombre"}
                            name={"first_name"}
                            control={control}
                        />
                    </div>
                    <div className="w-full">
                        <MyTextField
                            label={"Apellido"}
                            name={"last_name"}
                            control={control}
                        />
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-8 w-[350px] md:w-[700px] mt-6">
                    <div className="w-full">
                        <MyTextField
                            label={"Email"}
                            name={"email"}
                            control={control}
                        />
                    </div>
                    <div className="w-full">
                        <MyTextField
                            label={"Teléfono"}
                            name={"telefono"}
                            control={control}
                        />
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-8 w-[350px] md:w-[700px] mt-6 mb-6">
                    <div className="w-full">
                        <MyPassField
                            label={"Contraseña"}
                            name={"password"}
                            control={control}
                        />
                    </div>
                    <div className="w-full">
                        <MyPassField
                            label={"Confirmar contraseña"}
                            name={"password2"}
                            control={control}
                        />
                    </div>
                </div>

                {/* <div className="mt-6 w-[350px] md:w-[700px]">
                    <label className="text-black/70" htmlFor="name">Message</label>
                    <textarea className="w-full mt-2 p-2 h-40 border border-gray-500/30 rounded resize-none outline-none focus:border-indigo-300" required></textarea>
                </div> */}

                {/* <div className="mt-6 mb-6 max-w-md w-full p-6 bg-white rounded-lg border border-gray-500/30 shadow-[0px_1px_15px_0px] shadow-black/10 text-sm">
                    <label htmlFor="name">Foto</label>
                    <label htmlFor="fileInput" className="border-2 border-dotted border-gray-400 p-8 mt-2 flex flex-col items-center gap-4 cursor-pointer hover:border-purple-400 transition">
                        <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.085 2.583H7.75a2.583 2.583 0 0 0-2.583 2.584v20.666a2.583 2.583 0 0 0 2.583 2.584h15.5a2.583 2.583 0 0 0 2.584-2.584v-15.5m-7.75-7.75 7.75 7.75m-7.75-7.75v7.75h7.75M15.5 23.25V15.5m-3.875 3.875h7.75" stroke="#3f2b96" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className="text-gray-500">Arrastre el archivo aquí para cargarlo</p>
                        <p className="text-gray-500">O <span className="text-purple-700 underline">click aquí</span> para seleccionar foto</p>
                        <input id="fileInput" type="file" className="hidden" />
                    </label>
                </div> */}

                <MyButton
                    type={"submit"}
                    label={"Registrar"}
                />
            </form>

        </div>




    );
}

export default Register;