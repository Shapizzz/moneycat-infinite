import React, { useState } from 'react';
import { Button, Box, Checkbox, FormControl, InputLabel, MenuItem, Select, SelectChangeEvent, TextField, Typography } from '@mui/material';
import Modal from '@mui/material/Modal';
import { SxProps, Theme } from '@mui/material/styles';
import { Plus as PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus';
import { Stats } from '@/app/dashboard/taxes-tracker/page';

// Modal style with proper typing
const modalStyle: SxProps<Theme> = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

interface EstimateIncomeModalProps {
  onSubmit: (stats: Stats) => void;
}

const EstimateIncomeModal: React.FC<EstimateIncomeModalProps> = ({onSubmit}) => {
  const [open, setOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Stats>({
    totalIncome: 0,
    totalCapGains: 0,
    totalFedTaxable: 0,
    totalFedWithhold: 0,
    totalStateTaxable: 0,
    totalStateWithhold: 0,
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    onSubmit(formData);
    setIsSubmitting(false);
    setOpen(false);
  };

  return (
    <div>
      <Button 
        startIcon={<PlusIcon fontSize="var(--icon-fontSize-md)" />} 
        variant="contained"
        onClick={handleOpen}
      >
        Estimate Future Income
      </Button>
      
    <Modal open={open} onClose={handleClose}>
    <Box sx={modalStyle}>
        <Typography variant="h6" component="h2" mb={2}>
        Estimate Future Income
        </Typography>
        <form onSubmit={handleSubmit}>
        <TextField
            margin="normal"
            fullWidth
            name="totalIncome"
            label="Total Regular Income"
            type="number"
            value={formData.totalIncome}
            onChange={handleChange}
            inputProps={{ step: "0.01" }}
        />
        <TextField
            margin="normal"
            fullWidth
            name="totalCapGains"
            label="Total Capital Gains"
            type="number"
            value={formData.totalCapGains}
            onChange={handleChange}
            inputProps={{ step: "0.01" }}
        />
        <TextField
            margin="normal"
            fullWidth
            name="totalFedTaxable"
            label="Federal Taxable Income"
            type="number"
            value={formData.totalFedTaxable}
            onChange={handleChange}
            inputProps={{ step: "0.01" }}
        />
        <TextField
            margin="normal"
            fullWidth
            name="totalFedWithhold"
            label="Federal Withholding"
            type="number"
            value={formData.totalFedWithhold}
            onChange={handleChange}
            inputProps={{ step: "0.01" }}
        />
        <TextField
            margin="normal"
            fullWidth
            name="totalStateTaxable"
            label="State Taxable Income"
            type="number"
            value={formData.totalStateTaxable}
            onChange={handleChange}
            inputProps={{ step: "0.01" }}
        />
        <TextField
            margin="normal"
            fullWidth
            name="totalStateWithhold"
            label="State Withholding"
            type="number"
            value={formData.totalStateWithhold}
            onChange={handleChange}
            inputProps={{ step: "0.01" }}
        />
        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
            <Button 
            variant="outlined" 
            fullWidth 
            onClick={handleClose}
            disabled={isSubmitting}
            >
            Cancel
            </Button>
            <Button 
            type="submit" 
            variant="contained" 
            fullWidth
            disabled={isSubmitting}
            >
            {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>
        </Box>
        </form>
    </Box>
    </Modal>
    </div>
  );
};

export default EstimateIncomeModal;