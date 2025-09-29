import React from 'react'
import { Dialog, DialogTitle, DialogContent, 
    DialogActions, Typography, IconButton, Button } from '@mui/material'
import { styled } from '@mui/material/styles';    
import NotListedLocationIcon from '@mui/icons-material/NotListedLocation';
import WarningIcon from '@mui/icons-material/Warning';

// 🔹 Styled components
const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiPaper-root': {
    padding: theme.spacing(2),
    position: 'absolute',
    top: theme.spacing(5),
  },
}));

const TitleIcon = styled(IconButton)(({ theme }) => ({
//   backgroundColor: theme.palette.secondary.light,
  color: theme.palette.error.main,
  '&:hover': {
    backgroundColor: theme.palette.error.light,
    cursor: 'default',
  },
  '& .MuiSvgIcon-root': {
    fontSize: '8rem',
  },
}));

export default function ConfirmDialog({ confirmDialog, setConfirmDialog }) {
  return (
    <StyledDialog open={confirmDialog.isOpen}>
      <DialogTitle sx={{ textAlign: 'center' }}>
        <TitleIcon disableRipple>
          <WarningIcon />
        </TitleIcon>
      </DialogTitle>

      <DialogContent sx={{ textAlign: 'center' }}>
        <Typography variant="h6">{confirmDialog.title}</Typography>
        <Typography variant="subtitle2">{confirmDialog.subTitle}</Typography>
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button
            variant="contained"
            color="secondary"
            onClick={() =>
            setConfirmDialog({ ...confirmDialog, isOpen: false })
          }
        >No</Button>
        <Button 
            variant="contained"
            color="error" 
            onClick={confirmDialog.onConfirm} 
        >Si</Button>
      </DialogActions>
    </StyledDialog>
  );
}