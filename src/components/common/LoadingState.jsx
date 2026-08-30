import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

// Pure presentational component - no state, no side effects.
export default function LoadingState({ label = 'Loading...' }) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      py={6}
      data-testid="loading-state"
    >
      <CircularProgress size={36} />
      <Typography variant="body2" color="text.secondary" mt={2}>
        {label}
      </Typography>
    </Box>
  );
}
