import React, { useState, useEffect } from "react";
import { Box, Typography, Grid, CircularProgress, GlobalStyles } from "@mui/material";
import UserCard from "./components/UserCard";
import PaginationControls from "./components/PaginationControls";
import LimitSelector from "./components/LimitSelector";

export default function App() {
  const [users, setUsers] = useState([]);
  const [limit, setLimit] = useState(6);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/users?limit=${limit}&skip=${(page - 1) * limit}`)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
        setTotal(data.total);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [limit, page]);

  const totalPages = Math.ceil(total / limit);

  return (
    <>
      <GlobalStyles
        styles={{
          html: { margin: 0, padding: 0, backgroundColor: "#222", overflowX: "hidden" },
          body: { margin: 0, padding: 0, backgroundColor: "#222", overflowX: "hidden" },
          "#root": { margin: 0, padding: 0, backgroundColor: "#222" },
        }}
      />

      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 5,
          bgcolor: "#222",
          overflowX: "hidden",
        }}
      >
        <Typography
          variant="h4"
          sx={{ mb: 3, color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
        >
          Users Pagination
        </Typography>

        <LimitSelector limit={limit} setLimit={setLimit} setPage={setPage} />

        {loading ? (
          <Box display="flex" justifyContent="center" mt={5}>
            <CircularProgress color="warning" />
          </Box>
        ) : (
          <Grid container spacing={3} justifyContent="center" px={3}>
            {users.map((user) => (
              <Grid item key={user.id} xs={12} sm={6} md={4} lg={2}>
                <UserCard user={user} />
              </Grid>
            ))}
          </Grid>
        )}

        <PaginationControls
          page={page}
          totalPages={totalPages}
          setPage={setPage}
        />
      </Box>
    </>
  );
}
