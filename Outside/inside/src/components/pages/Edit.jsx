import { React, useEffect, useState } from 'react'
import { Box, Button, Typography } from '@mui/material'
import AddBoxIcon from '@mui/icons-material/AddBox';
import TextForm from '../forms/TextForm';
import AxiosInstance from '../context/AxiosInstance'
import Dayjs from 'dayjs'
import { useNavigate, useParams } from 'react-router-dom'
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { useFormik } from 'formik';
import MyMessage from '../layout/Message'
import MyButton from '../forms/MyButton'

///////////////////////////////////////////////

const Edit = () => {
  const MyParameter = useParams()
  const MyId = MyParameter.id


  const [first_name, setName] = useState([])
  const [last_name, setLastName] = useState([])
  const [telefono, setTelefono] = useState([])
  const [message, setMessage] = useState([])
  const [myData, setMyData] = useState({
    first_name: "",
    last_name: "",
    telefono: "",
  })
  console.log("My data", myData)
  const navigate = useNavigate()

  const GetData = () => {
    AxiosInstance.get(`users/`).then((res) => {
      setName(res.data)
      console.log(res.data)
    })

    AxiosInstance.get(`users/`).then((res) => {
      setLastName(res.data)
      console.log(res.data)
    })

    AxiosInstance.get(`users/`).then((res) => {
      setTelefono(res.data)
      console.log(res.data)
    })

    AxiosInstance.get(`users/${MyId}/`).then((res) => {
      setMyData(res.data)
      console.log(res.data)
    })
  }

  useEffect(() => {
    GetData()
  }, [])

  const validationSchema = yup.object({
    first_name: yup
      .string("The name must be text")
      .required("Name is required"),
    last_name: yup
      .string("The last name must be text")
      .required("Last name is required"),
    telefono: yup
      .number("Telefono must be a number")
      .required("Attendance is required"),
  })

  const formik = useFormik({
    initialValues: {
      first_name: myData.first_name,
      last_name: myData.last_name,
      telefono: myData.telefono,
    },
    enableReinitialize: true,
    validationSchema: validationSchema,

    onSubmit: (values) => {
      AxiosInstance.patch(`users/${MyId}/`, values)
        .then(() => {
          setMessage(
            <MyMessage
              messageText={"You succesfully updated data in the database!"}
              messagecolor={"green"}
            />
          )
          setTimeout(() => {
            navigate('/residentes')
          }, 1500)
        })
    }
  })

  console.log("Form values", formik.values)

  return (
    <div>
      <form onSubmit={formik.handleSubmit}
      className="flex flex-col items-center text-sm">
        {message}
        {/* <p className="text-lg text-blue-600 font-medium pb-2">Contact Us</p> */}
        <h1 className="text-4xl font-semibold text-center pb-4 mb-4">Actualizar datos del Residente</h1>
        {/* <p className="text-sm text-gray-500 text-center pb-10">Lorem Ipsum is simply dummy text of the printing and typesetting industry.<br />Lorem Ipsum has been the industry's standard dummy text.</p> */}

        <div className="flex flex-col md:flex-row items-center gap-8 w-[350px] md:w-[700px] mt-4">
          <div className="w-full">
            <TextForm
              label={"Nombre"}
              name='first_name'
              value={formik.values.first_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.first_name && Boolean(formik.errors.first_name)}
              helperText={formik.touched.first_name && formik.errors.first_name}
            />
          </div>
          <div className="w-full">

            <TextForm
              label={"Apellido"}
              name='last_name'
              value={formik.values.last_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.last_name && Boolean(formik.errors.last_name)}
              helperText={formik.touched.last_name && formik.errors.last_name}
            />

          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8 w-[350px] md:w-[700px] mt-7">
          <div className="w-full">
            <TextForm
              label={"Telefono"}
              name='telefono'
              value={formik.values.telefono}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.telefono && Boolean(formik.errors.telefono)}
              helperText={formik.touched.telefono && formik.errors.telefono}
            />
          </div>
          <div className="w-full">

            {/* <TextForm
              label={"Apellido"}
              name='last_name'
              value={formik.values.last_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.last_name && Boolean(formik.errors.last_name)}
              helperText={formik.touched.last_name && formik.errors.last_name}
            /> */}

          </div>
        </div>

        {/* <div className="mt-6 w-[350px] md:w-[700px]">
          <label className="text-black/70" htmlFor="name">Message</label>
          <textarea className="w-full mt-2 p-2 h-40 border border-gray-500/30 rounded resize-none outline-none focus:border-indigo-300" required></textarea>
        </div> */}

        <div className="mt-6 mb-6 max-w-md w-full p-6 bg-white rounded-lg border border-gray-500/30 shadow-[0px_1px_15px_0px] shadow-black/10 text-sm">
            <label htmlFor="name">Foto</label>
            <label htmlFor="fileInput" className="border-2 border-dotted border-gray-400 p-8 mt-2 flex flex-col items-center gap-4 cursor-pointer hover:border-purple-400 transition">
                <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.085 2.583H7.75a2.583 2.583 0 0 0-2.583 2.584v20.666a2.583 2.583 0 0 0 2.583 2.584h15.5a2.583 2.583 0 0 0 2.584-2.584v-15.5m-7.75-7.75 7.75 7.75m-7.75-7.75v7.75h7.75M15.5 23.25V15.5m-3.875 3.875h7.75" stroke="#3f2b96" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className="text-gray-500">Arrastre el archivo aquí para cargarlo</p>
                <p className="text-gray-500">O <span className="text-purple-700 underline">click aquí</span> para seleccionar foto</p>
                <input id="fileInput" type="file" className="hidden" />
            </label>
        
            {/* <div className="mt-6 flex justify-end gap-4">
                <button type="button" className="px-9 py-2 border border-gray-500/50 bg-white hover:bg-blue-100/30 active:scale-95 transition-all text-gray-500 rounded">
                    Cancel
                </button>
                <button type="button" className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 active:scale-95 transition-all text-white rounded">
                    Upload File
                </button>
            </div> */}
        </div>

        <MyButton

            type={"submit"}
            label={"Guardar Cambios"}
          />


      </form>
    </div>
  )
}

export default Edit




// const Edit = () => {
//   const { id } = useParams();

//   if (id) {
//     // lógica para editar el registro con ese id
//   } else {
//     // lógica para crear uno nuevo
//   }

//   return <div>Formulario de edición</div>;
// };

// export default Edit