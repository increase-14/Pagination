import React from "react";
import { Box, Button, Typography } from "@mui/material";

export default function PaginationControls({ page, totalPages, setPage }) {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" mt={4}>
      <Button
        variant="contained"
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        sx={{ mr: 2, bgcolor: "#ff8800", "&:hover": { bgcolor: "#ff9900" } }}
      >
        Prev
      </Button>

      <Typography color="#fff" mx={2}>
        {page} / {totalPages || 1}
      </Typography>

      <Button
        variant="contained"
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        sx={{ ml: 2, bgcolor: "#ff8800", "&:hover": { bgcolor: "#ff9900" } }}
      >
        Next
      </Button>
    </Box>
  );
}
