import React, { useState } from 'react';
import { Button, Box, Checkbox, FormControl, InputLabel, MenuItem, Select, SelectChangeEvent, TextField, Typography } from '@mui/material';
import Modal from '@mui/material/Modal';
import { SxProps, Theme } from '@mui/material/styles';
import { Plus as PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus';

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

export interface Fields {
    amount: number;
    description: string;
    date: string;
    tax_year: string;
    fed_taxable: string;
    state_taxable: string;
    fed_wth: string;
    state_wth: string;
    state: string;
    type: string;
}

const AddIncomeModal: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState<Fields>({
    amount: 0,
    description: '',
    date: new Date().toISOString().split('T')[0],
    tax_year: new Date().getFullYear().toString(),
    fed_taxable: 'Y',
    state_taxable: 'Y',
    fed_wth: '0',
    state_wth: '0',
    state: 'NJ',
    type: '',
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setSubmitSuccess(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

    const handleTypeChange = (e: SelectChangeEvent) => {
    setFormData(prev => ({
        ...prev,
        type: e.target.value as string
    }));
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        amount: Number(formData.amount),
        fed_wth: Number(formData.fed_wth),
        state_wth: Number(formData.state_wth)
      };

      console.log('Submitting payload:', payload);

      const response = await fetch('/api/mysql/enter-income', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      
      if (response.ok) {
        setSubmitSuccess(true);
        // Reset form after successful submission
        setFormData({
          amount: 0,
          description: '',
          date: new Date().toISOString().split('T')[0],
          tax_year: new Date().getFullYear().toString(),
          fed_taxable: 'Y',
          state_taxable: 'Y',
          fed_wth: '0',
          state_wth: '0',
          state: 'NJ',
          type: '',
        });
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Button 
        startIcon={<PlusIcon fontSize="var(--icon-fontSize-md)" />} 
        variant="contained"
        onClick={handleOpen}
      >
        Add Income
      </Button>
      
      <Modal open={open} onClose={handleClose}>
        <Box sx={modalStyle}>
          <Typography variant="h6" component="h2" mb={2}>
            Add New Income
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              fullWidth
              required
              name="amount"
              label="Amount"
              type="number"
              value={formData.amount}
              onChange={handleChange}
              inputProps={{ step: "0.01" }}
            />
            <TextField
              margin="normal"
              fullWidth
              required
              name="date"
              label="Date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              margin="normal"
              fullWidth
              name="description"
              label="Description"
              value={formData.description}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              fullWidth
              required
              name="tax_year"
              label="Tax Year"
              type="number"
              value={formData.tax_year}
              onChange={handleChange}
            />
            <Checkbox
              name="fed_taxable"
              checked={formData.fed_taxable === 'Y'}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                fed_taxable: e.target.checked ? 'Y' : 'N'
              }))}></Checkbox>
            <label htmlFor="fed_taxable">Federal Taxable</label>
            <Checkbox
              name="state_taxable"
              checked={formData.state_taxable === 'Y'}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                state_taxable: e.target.checked ? 'Y' : 'N'
              }))}></Checkbox>
            <label htmlFor="state_taxable">State Taxable</label>
            <TextField
              margin="normal"
              fullWidth
              name="fed_wth"
              label="Federal Withholding"
              type="number"
              value={formData.fed_wth}
              onChange={handleChange}
              inputProps={{ step: "0.01" }}
            />
            <TextField
              margin="normal"
              fullWidth
              name="state_wth"
              label="State Withholding"
              type="number"
              value={formData.state_wth}
              onChange={handleChange}
              inputProps={{ step: "0.01" }}
            />
            <TextField
              margin="normal"
              fullWidth
              name="state"
              label="State"
              value={formData.state}
              onChange={handleChange}
            />
            <FormControl fullWidth margin="normal" required>
            <InputLabel id="income-type-label">Type</InputLabel>
            <Select
                labelId="income-type-label"
                id="type"
                name="type"
                value={formData.type}
                label="Type *"
                onChange={handleTypeChange}
            >
                <MenuItem value="I">Income (W-2, Interest, etc.)</MenuItem>
                <MenuItem value="C">Capital Gains</MenuItem>
            </Select>
            </FormControl>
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
            {submitSuccess && (
              <Typography color="success.main" sx={{ mt: 2 }}>
                Income submitted successfully!
              </Typography>
            )}
          </form>
        </Box>
      </Modal>
    </div>
  );
};

export default AddIncomeModal;