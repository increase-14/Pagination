import React from "react";
import { Card, CardContent, Typography, Avatar } from "@mui/material";

export default function UserCard({ user }) {
  return (
    <Card
      sx={{
        borderRadius: 2,
        backgroundColor: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(6px)",
        textAlign: "center",
        py: 2,
      }}
    >
      <Avatar
        src={user.image}
        alt={user.firstName}
        sx={{
          width: 70,
          height: 70,
          margin: "auto",
          mb: 1.5,
          border: "2px solid #ff8800",
        }}
      />
      <CardContent>
        <Typography fontWeight={600}>
          {user.firstName} {user.lastName}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {user.email}
        </Typography>
        <Typography variant="body2" mt={1}>
          Age: {user.age}
        </Typography>
      </CardContent>
    </Card>
  );
}
