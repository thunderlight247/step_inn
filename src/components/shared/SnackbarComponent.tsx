"use client";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useAppContext } from "@/context/AppContext";

export default function SnackbarComponent() {
  const { snackbar, closeSnackbar } = useAppContext();

  return (
    <Snackbar
      open={snackbar.open}
      autoHideDuration={4000}
      onClose={(_, reason) => {
        if (reason !== "clickaway") closeSnackbar();
      }}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      sx={{ zIndex: 1400 }}
    >
      <Alert
        onClose={closeSnackbar}
        severity={snackbar.severity}
        variant="filled"
        sx={{
          width: "100%",
          borderRadius: "14px",
          fontFamily: "inherit",
          bgcolor:
            snackbar.severity === "error"
              ? "#a02f25"
              : snackbar.severity === "info"
                ? "#404040"
                : "#262626",
        }}
      >
        {snackbar.text}
      </Alert>
    </Snackbar>
  );
}
