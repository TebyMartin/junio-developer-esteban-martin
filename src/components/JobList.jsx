import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
} from "@mui/material";
import { applyToJob } from "../services/api";

function JobList({ jobs, candidate }) {
  const [repoUrls, setRepoUrls] = useState({});
  const [status, setStatus] = useState({});

  const handleChange = (jobId, value) => {
    setRepoUrls({ ...repoUrls, [jobId]: value });
  };

  const handleSubmit = async (jobId) => {
    if (!repoUrls[jobId]) {
      setStatus({ ...status, [jobId]: "error" });
      return;
    }

    try {
      setStatus({ ...status, [jobId]: "loading" });

      await applyToJob({
        uuid: candidate.uuid,
        jobId: jobId,
        candidateId: candidate.candidateId,
        applicationId: candidate.applicationId,
        repoUrl: repoUrls[jobId],
      });

      setStatus({ ...status, [jobId]: "success" });
    } catch (err) {
      setStatus({ ...status, [jobId]: "error" });
    }
  };

  return (
    <Stack spacing={3}>
      {jobs.map((job) => (
        <Card key={job.id} elevation={3}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {job.title}
            </Typography>

            <TextField
              fullWidth
              label="GitHub Repository URL"
              variant="outlined"
              margin="normal"
              value={repoUrls[job.id] || ""}
              onChange={(e) => handleChange(job.id, e.target.value)}
            />

            <Button
              variant="contained"
              onClick={() => handleSubmit(job.id)}
              disabled={status[job.id] === "loading"}
            >
              {status[job.id] === "loading" ? "Submitting..." : "Submit"}
            </Button>

            {status[job.id] === "success" && (
              <Alert sx={{ mt: 2 }} severity="success">
                ¡Postulación enviada correctamente!
              </Alert>
            )}

            {status[job.id] === "error" && (
              <Alert sx={{ mt: 2 }} severity="error">
                Error al enviar la postulación.
              </Alert>
            )}
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}

export default JobList;
