import React from 'react';
import { Box, Typography } from '@mui/material';
import InboxIcon from '@mui/icons-material/InboxOutlined';

export default function EmptyState({ title = 'No data found', subtitle }) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      py={6}
      color="text.secondary"
      data-testid="empty-state"
    >
      <InboxIcon fontSize="large" />
      <Typography variant="subtitle1" mt={1}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" mt={0.5}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
