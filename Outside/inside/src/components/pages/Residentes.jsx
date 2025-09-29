import { React, useEffect, useMemo, useState } from 'react'
import AxiosInstance from '../context/AxiosInstance'
import '../../App.css'
// import Dayjs from 'dayjs';
import { Box, IconButton, Button, Typography } from '@mui/material'
import { MaterialReactTable } from 'material-react-table';
import { Edit as EditIcon, Delete as DeleteIcon, Visibility as Vista } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom'
import Notification from "../layout/Notification";
import ConfirmDialog from "../layout/ConfirmDialog";


function Residentes() {

    const [myData, setMyData] = useState()
    const [loading, setLoading] = useState(true)
    const [notify, setNotify] = useState({ isOpen: false, message: '', type: '' })
    const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, title: '', subTitle: '' })
    const navigate = useNavigate()
    const GetData = () => {
        AxiosInstance.get(`users/`).then((res) => {
            setMyData(res.data)
            console.log(res.data)
            setLoading(false)
        })
    }

    useEffect(() => {
        GetData();
    }, [])

    const onDelete = (id) => {
        setConfirmDialog({ ...confirmDialog, isOpen: false })
        AxiosInstance.delete(`users/${id}/`).then((res) => {
            console.log("Deleted", res)
        })
        setNotify({
            isOpen: true,
            message: 'Deleted Successfully',
            type: 'error'
        })
        GetData()
    }

    const columns = useMemo(
        () => [
            {
                accessorKey: 'id', //access nested data with dot notation
                header: 'ID',
                size: 10,
                muiTableHeadCellProps: { align: 'center' }, //custom props
                muiTableBodyCellProps: { align: 'center' }, //custom props
            },
            {
                accessorKey: 'first_name',
                header: 'Nombre',
                //   size: 150,
            },
            {
                accessorKey: 'telefono', //normal accessorKey
                header: 'Telefono',
                //   size: 200,
            },
        ],
        [],
    );
    // ------------------------------------------

    // ------------------------------------------
    return (
        <div className="flex-1 py-10 flex flex-col justify-between">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
            {loading ? <p>Loading data...</p> :
                <MaterialReactTable

                    columns={columns}
                    data={myData}
                    defaultColumn={{
                        minWidth: 30,
                        //allow columns to be resized smaller than default
                        // muiTableBodyCellProps: { align: 'center' },
                        // muiTableHeadCellProps: { align: 'center' },
                        muiTableHeadCellProps: {
                            sx: {
                                '& .Mui-TableHeadCell-Content': {
                                    justifyContent: 'space-between',
                                },
                            },
                        },
                    }}

                    enableRowActions
                    positionActionsColumn='last'
                    displayColumnDefOptions={{
                        'mrt-row-actions': {
                            size: 80,
                            // grow: false,
                        },
                    }}
                    renderRowActions={({ row }) => (
                        // <Box sx={{ display: 'flex', flexWrap: 'nowrap', gap: '8px' }}></Box>
                        <Box sx={{ display: 'flex', gap: '1rem' }}>
                            <IconButton color="primary" component={Link} to={`edit/${row.original.id}`}>
                                <EditIcon />
                            </IconButton>

                            <IconButton color="success" component={Link} to={`edit/${row.original.id}`}>
                                <Vista />
                            </IconButton>

                            {/* <IconButton color="error" component={Link} to={`delete/${row.original.id}`}> */}
                            <IconButton color="error" onClick={() =>
                                setConfirmDialog({
                                    isOpen: true,
                                    title: '¿Esta seguro de eliminar este registro?',
                                    subTitle: "No puede deshacer esta operación",
                                    onConfirm: () => { onDelete(row.original.id) }
                                })
                            }>
                                <DeleteIcon />
                            </IconButton>
                        </Box>
                    )}
                    renderTopToolbarCustomActions={({ table }) => (
                        <Box sx={{ display: 'flex', gap: '2rem' }}>
                            <Typography component="span" variant="h2"
                                sx={{ fontWeight: 'bold', fontSize: '2rem', 
                                marginLeft: 9, marginTop: 3, marginRight: 8, width: 380 }}>
                                Lista de Residentes
                            </Typography>

                            <Button sx={{marginLeft: 20, marginBottom: 2, marginTop: 2}}
                                className='purpleButton'
                                variant="contained"
                                onClick={() => {
                                    navigate(`register/`)
                                }}>
                                Nuevo residente
                            </Button>
                        </Box>
                    )}
                />
            }
            <Notification
                notify={notify}
                setNotify={setNotify}
            />
            <ConfirmDialog
                confirmDialog={confirmDialog}
                setConfirmDialog={setConfirmDialog}
            />
        </div>
    )
}

export default Residentes