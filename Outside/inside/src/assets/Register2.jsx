// import '../../App.css'
// import { Box } from '@mui/material'
// import MyTextField from '../forms/MyTextField'
// import MyPassField from '../forms/MyPassField'
// import MyButton from '../forms/MyButton'
// import {Link} from 'react-router-dom'
// import {useForm} from 'react-hook-form'
// import AxiosInstance from '../AxiosInstance'
// import { useNavigate } from 'react-router-dom'
// import {yupResolver} from "@hookform/resolvers/yup"
// import * as yup from "yup"


// const Register = () =>{
//     const navigate = useNavigate()

//     const schema = yup
//     .object({
//         email: yup.string().email('Field expects an email adress').required('Email is a required field'),
//         password: yup.string()
//                     .required('Password is a required field')
//                     .min(8,'Password must be at least 8 characters'),
                    
                    
//         password2: yup.string().required('Password confirmation is a required field')
//                      .oneOf([yup.ref('password'),null], 'Passwords must match')

//     })  

//     const {handleSubmit, control} = useForm({resolver: yupResolver(schema)})

//     const submission = (data) => {
//         AxiosInstance.post(`register/`,{
//             email: data.email, 
//             password: data.password,
//         })

//         .then(() => {
//             navigate(`/`)
//         }
//         )
//     }

//     return(
//         <div className={"myBackground"}> 

//             <form onSubmit={handleSubmit(submission)}>
                 
//             <Box className={"whiteBox"}>
                
//                 <Box className={"itemBox"}>
//                     <Box className={"title"}> User registration </Box>
//                 </Box>

//                 <Box className={"itemBox"}>
//                     <MyTextField
//                     label={"Email"}
//                     name ={"email"}
//                     control={control}
//                     />
//                 </Box>

//                 <Box className={"itemBox"}>
//                     <MyPassField
//                     label={"Password"}
//                     name={"password"}
//                     control={control}
//                     />
//                 </Box>

//                 <Box className={"itemBox"}>
//                     <MyPassField
//                     label={"Confirm password"}
//                     name={"password2"}
//                     control={control}
//                     />
//                 </Box>

//                 <Box className={"itemBox"}>
//                     <MyButton 
//                         type={"submit"}
//                         label={"Register"}
//                     />
//                 </Box>

//                 <Box className={"itemBox"}>
//                     <Link to="/"> Already registered? Please login! </Link>
//                 </Box>


//             </Box>

//             </form> 
            
//         </div>
//     )

// }

// export default Register

////////////////       HOME    ////////////////////////////
// import AxiosInstance from '../context/AxiosInstance'
// import { React, useEffect, useState } from 'react'
// import { Box } from '@mui/material'

// const Home = () => {
//   const [myData, setMyData] = useState([])   // arreglo vacío
//   const [loading, setLoading] = useState(true)

//   const GetData = () => {
//     AxiosInstance.get(`users/`)
//       .then((res) => {
//         setMyData(res.data || [])   // siempre aseguramos un array
//         console.log(res.data)
//       })
//       .catch((err) => {
//         console.error("Error al obtener los datos:", err)
//       })
//       .finally(() => {
//         setLoading(false)
//       })
//   }

//   useEffect(() => {
//     GetData()
//   }, [])

//   return (
//     <div>
//       {loading ? (
//         <div>Cargando datos...</div>   // mientras llega la info
//       ) : (
//         <>
//           {myData.length === 0 ? (
//             <div>No hay usuarios disponibles.</div>   // mensaje si la API devuelve vacío
//           ) : (
//             myData.map((item, index) => (
//               <Box key={index} sx={{ p: 2, m: 2, boxShadow: 3 }}>
//                 <div>ID: {item.id}</div>
//                 <div>Email: {item.email}</div>
//                 <div>Nombre: {item.first_name} {item.last_name}</div>
//                 <div>Teléfono: {item.telefono}</div>
//               </Box>
//             ))
//           )}
//         </>
//       )}
//     </div>
//   )
// }

// export default Home