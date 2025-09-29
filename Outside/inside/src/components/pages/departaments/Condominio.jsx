import { useState, useEffect } from "react";
import AxiosInstance from "../../context/AxiosInstance";
import { Box, Typography } from '@mui/material'
import AddBoxIcon from '@mui/icons-material/AddBox';
import TextForm from '../../forms/TextForm';
import SelectForm from '../../forms/SelectForm';
import DescriptionForm from '../../forms/DescriptionForm';
import Button from '@mui/material/Button';
import MyButton from '../../forms/MyButton'
import { useFormik } from 'formik';
import * as yup from 'yup';
import Message from '../../layout/Message';
import { useNavigate } from 'react-router';

function Condominio() {
    const [condominio, setCondominio] = useState([])
    const [bloque, setBloque] = useState([])
    // const [apartamento, setApartamento] = useState([])
    const [message, setMessage] = useState([])
    const navigate = useNavigate()

    console.log("Condominio", condominio)
    console.log("Bloque", bloque)
    // console.log("Apartamento", apartamento)

    const GetData = () => {
        AxiosInstance.get(`condominios/`).then((res) => {
            console.log(res)
            setCondominio(res.data)
        })

        AxiosInstance.get(`bloques/`).then((res) => {

            setBloque(res.data)
        })

        // AxiosInstance.get(`apartamentos/`).then((res) => {
        //     setApartamento(res.data)
        // })
    }

    useEffect(() => {
        GetData()
    }, [])

    const validationSchema = yup.object({
        nombre: yup
            .string("Este campo debe ser solo texto")
            .required("Este campo es obligatorio"),
        bloque: yup
            .number("Este campo debe ser solo texto")
            .required("Seleccione al menos una opcion por favor"),
        descripcion: yup
            .string("Este campo debe ser solo texto")
            .required("Este campo es obligatorio"),
        // characteristic: yup
        //     .array()
        //     .min(1, "Select at least one option")
    })

    const formik = useFormik({
        initialValues: {
            nombre: "",
            bloque: "",
            descripcion: "",
            // league: "",
            // attendance: "",
            // city: "",
            // characteristic: [],
        },
        validationSchema: validationSchema,

        onSubmit: (values) => {
            AxiosInstance.post(`apartamentos/`, values)
                .then(() => {
                    setMessage(
                        <Message
                            messageText={"You succesfully submitted data to the database!"}
                            messagecolor={"green"}
                        />
                    )
                    setTimeout(() => {
                        navigate(`/condominio`)
                    }, 1500)
                })
        }
    })

    console.log("Form values", formik.values)
    console.log("Bloque ID", bloque)
    return (
        <div>
            <div className="max-w-6xl mx-auto p-6 flex flex-col gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-4 bg-white rounded-lg shadow text-sm max-w-80">
                        <img className="rounded-md max-h-40 w-full object-cover" src="https://images.unsplash.com/photo-1560264418-c4445382edbc?q=80&w=400" alt="officeImage" />
                        <p className="text-gray-900 text-xl font-semibold ml-2 mt-2">Datos SGC Condominium</p>
                        <p className="text-gray-500 mt-3 ml-2">
                            Direccion: Av. San Jorge Calle Los Olivos
                        </p>
                        <p className="text-gray-500 ml-2">
                            Telefono: 66723412
                        </p>
                        <p className="text-gray-500 ml-2">
                            Cantidad de Bloques: 3
                        </p>
                        <p className="text-gray-500 ml-2">
                            Cantidad de Apartamentos: 36
                        </p>
                    </div>

                    <form onSubmit={formik.handleSubmit}>
                        <Box >
                            <Typography sx={{ marginLeft: '15px', fontWeight: 'bold' }} variant='subtitle2'>
                                Habilitar nuevo Apartamento</Typography>
                        </Box>
                        {message}
                        <Box sx={{ marginBottom: '20px' }}>
                            <TextForm
                                label={"Apartamento"}
                                name='nombre'
                                value={formik.values.nombre}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.nombre && Boolean(formik.errors.nombre)}
                                helperText={formik.touched.nombre && formik.errors.nombre}
                            />
                        </Box>

                        <Box sx={{ marginBottom: '20px' }}>
                            <SelectForm
                                label={"Bloque"}
                                options={bloque}
                                name='bloque'
                                value={formik.values.bloque}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.bloque && Boolean(formik.errors.bloque)}
                                helperText={formik.touched.bloque && formik.errors.bloque}
                            />
                        </Box>

                        <Box sx={{ marginBottom: '20px' }}>
                            <DescriptionForm
                                sx={{ marginTop: '30px' }}
                                label={"Descripcion"}
                                rows={3}
                                name='descripcion'
                                value={formik.values.descripcion}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.descripcion && Boolean(formik.errors.descripcion)}
                                helperText={formik.touched.descripcion && formik.errors.descripcion}
                            />
                        </Box>

                        <Box sx={{ marginBottom: '20px' }}>
                            {/* <Button type="submit" variant="contained" fullWidth>Submit the data</Button> */}
                            <MyButton
                                label={"Guardar"}
                                type={"submit"}
                            />
                        </Box>

                    </form>

                  
                </div>
            </div>



        </div>
    )
}

export default Condominio