import { useLoaderData } from 'react-router-dom';
import JobListings from '../components/JobListings';

const JobsPage = () => {
  // El hook useLoaderData nos da acceso a los datos que cargó el 'loader'
  const jobs = useLoaderData();
  return (
    <section className="bg-blue-50 px-4 py-6">
      <JobListings jobs={jobs} />
    </section>
  );
};

export const jobsLoader = async () => {
  const res = await fetch('/api/jobs');
  const data = await res.json();
  return data;
};

export default JobsPage;
