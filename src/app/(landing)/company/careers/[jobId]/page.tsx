"use client";
import { useParams } from "next/navigation";

const JobPage = () => {
    const { jobId } = useParams();
    return <div>Job ID: {jobId}</div>;
};

export default JobPage;
