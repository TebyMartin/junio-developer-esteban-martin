import axios from "axios";

const BASE_URL =
  "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

const api = axios.create({
  baseURL: BASE_URL,
});

export const getCandidateByEmail = (email) =>
  api.get(`/api/candidate/get-by-email?email=${email}`);

export const getJobs = () => api.get("/api/jobs/get-list");

export const applyToJob = (data) =>
  api.post("/api/candidate/apply-to-job", data);
