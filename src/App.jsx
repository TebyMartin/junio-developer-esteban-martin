import { useEffect, useState } from "react";
import { Container, Typography, CircularProgress, Alert } from "@mui/material";
import JobList from "./components/JobList";
import { getCandidateByEmail, getJobs } from "./services/api";

function App() {
  const [jobs, setJobs] = useState([]);
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const email = "estebanmar856@gmail.com";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [candidateRes, jobsRes] = await Promise.all([
          getCandidateByEmail(email),
          getJobs(),
        ]);

        setCandidate(candidateRes.data);
        setJobs(jobsRes.data);
      } catch (err) {
        setError("Error cargando datos");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Vacantes disponibles
      </Typography>

      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}

      {!loading && candidate && <JobList jobs={jobs} candidate={candidate} />}
    </Container>
  );
}

export default App;
