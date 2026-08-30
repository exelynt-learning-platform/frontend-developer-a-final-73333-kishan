import React from 'react';
import { Alert, AlertTitle, Button, Box } from '@mui/material';

export default function ErrorState({ message, onRetry }) {
  return (
    <Box py={2} data-testid="error-state">
      <Alert
        severity="error"
        action={
          onRetry ? (
            <Button color="inherit" size="small" onClick={onRetry} data-testid="retry-button">
              Retry
            </Button>
          ) : undefined
        }
      >
        <AlertTitle>Something went wrong</AlertTitle>
        {message || 'An unexpected error occurred.'}
      </Alert>
    </Box>
  );
}
