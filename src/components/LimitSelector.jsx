import React from "react";
import { Box, Typography, Select, MenuItem } from "@mui/material";

export default function LimitSelector({ limit, setLimit, setPage }) {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      mb={3}
      bgcolor="rgba(255,255,255,0.1)"
      p={2}
      borderRadius={2}
    >
      <Typography variant="body1" sx={{ mr: 2, color: "#fff" }}>
        Limit:
      </Typography>
      <Select
        value={limit}
        onChange={(e) => {
          setLimit(Number(e.target.value));
          setPage(1);
        }}
        size="small"
        sx={{ backgroundColor: "#fff", borderRadius: 1, minWidth: 70 }}
      >
        {[4, 6, 8, 10, 12].map((n) => (
          <MenuItem key={n} value={n}>
            {n}
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
}
