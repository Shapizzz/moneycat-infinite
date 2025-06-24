'use client'; // Required for interactivity

import * as React from 'react';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';

export function FundSelect() {
  const [fund, setFund] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setFund(event.target.value as string);
  };

  return (
<FormControl>
  <InputLabel id="testLabel">Age</InputLabel>
  <Select
    labelId="fundSelectLabel"
    id="fundSelect"
    value={fund}
    label="Age"
    onChange={handleChange}
  >
    <MenuItem value={'01'}>Health & Welfare</MenuItem>
    <MenuItem value={'02'}>Pension</MenuItem>
    <MenuItem value={'03'}>Annuity</MenuItem>
    <MenuItem value={'04'}>Vacation</MenuItem>
  </Select>
</FormControl>
  );
}