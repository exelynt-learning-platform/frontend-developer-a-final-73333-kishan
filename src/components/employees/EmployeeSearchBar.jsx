import React, { useState } from 'react';
import { Box, TextField, Button, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import IconButton from '@mui/material/IconButton';

export default function EmployeeSearchBar({ onSearch, onClear, loading }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  };

  const handleClear = () => {
    setValue('');
    onClear();
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      display="flex"
      gap={1}
      flexWrap="wrap"
      alignItems="center"
      data-testid="employee-search-bar"
    >
      <TextField
        size="small"
        label="Search by Employee ID"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
          endAdornment: value && (
            <InputAdornment position="end">
              <IconButton size="small" onClick={handleClear} aria-label="clear-search">
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        }}
        inputProps={{ 'data-testid': 'search-input' }}
      />
      <Button
        type="submit"
        variant="outlined"
        disabled={!value.trim() || loading}
        data-testid="search-submit"
      >
        Search
      </Button>
    </Box>
  );
}
