'use client'

import React, { useState } from 'react';
import { Stack, Box, Button, TextField, MenuItem, Select, InputLabel, FormControl, Typography, Paper, Container} from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';

interface Fields {
  // payment_id: number;
  description: string;
  date: string;
  amount: number; // Changed from string to number
  spending_category_name: number; // Frontend name
}

// For database operations:
interface DBPayment {
  // payment_id: number;
  description: string;
  date: string;
  amount: number;
  spending_category: number; // Actual column name
}

const spendingCategories = [
  { id: 1, name: 'Groceries' },
  { id: 2, name: 'Utilities' },
  { id: 3, name: 'Rent' },
  { id: 4, name: 'Gas/Trains/Tolls' },
  { id: 5, name: 'Booze' },
  { id: 6, name: 'Restaurants' },
  { id: 7, name: 'Dating' },
  { id: 8, name: 'Travel/Vacation' },
  { id: 9, name: 'Discretionary' },
  { id: 10, name: 'Mandatory Other' },
];

export default function PaymentForm() {
  const [formData, setFormData] = useState<Fields>({
    // payment_id: 0,
    description: '',
    date: new Date().toISOString().split('T')[0], // Default to today's date
    amount: 0,
    spending_category_name: 1, // Default to first category
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name as string]: name === 'payment_id' || name === 'spending_category_name' 
        ? Number(value) 
        : value
    }));
  };

  // Update the handler type  
  const handleSelectChange = (e: SelectChangeEvent<number>) => {
  setFormData(prev => ({
       ...prev,
       spending_category_name: Number(e.target.value)
   }));
   };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(false);

    // Convert values to correct types before sending
    const payload = {
        ...formData,
        // payment_id: Number(formData.payment_id),
        amount: Number(formData.amount),
        spending_category_name: Number(formData.spending_category_name) // Will map to spending_category in DB
    };

    console.log('Submitting:', payload); // Verify data before sending

    try {
      const response = await fetch('/api/mysql/enter-payments', {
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
          // payment_id: 0,
          description: '',
          date: '',
          amount: 0,
          spending_category_name: 1,
        });
      } else {
        console.error('Error creating payment');
      }
    } catch (error) {
      console.error('Network error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
        <Stack spacing={3}>
        <Stack direction="row" spacing={3}>
            <Stack spacing={1} sx={{ flex: '1 1 auto' }}>
            <Typography variant="h4">Enter Transaction</Typography>
        
        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* <TextField
              label="Payment ID"
              name="payment_id"
              type="number"
              value={formData.payment_id}
              onChange={handleChange}
              required
              fullWidth
              variant="outlined"
            /> */}
            
            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              fullWidth
              variant="outlined"
            />

            <TextField
              label="Date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              fullWidth
              variant="outlined"
            />
            
            <TextField
              label="Amount"
              name="amount"
              type="number"
              value={formData.amount}
              onChange={handleChange}
              required
              fullWidth
              variant="outlined"
              inputProps={{ step: "0.01" }}
            />
            
            <FormControl fullWidth>
              <InputLabel id="category-label">Spending Category</InputLabel>
              <Select
                labelId="category-label"
                label="Spending Category"
                name="spending_category_name"
                value={formData.spending_category_name}
                onChange={handleSelectChange}
                required
              >
                {spendingCategories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={isSubmitting}
              sx={{ mt: 2 }}
              fullWidth
            >
              {isSubmitting ? 'Submitting...' : 'Submit Payment'}
            </Button>
            
            {submitSuccess && (
              <Typography color="success.main" sx={{ mt: 2 }}>
                Payment submitted successfully!
              </Typography>
            )}
          </Box>
        </form>
        </Stack>
      </Stack>
    </Stack>
  );
}