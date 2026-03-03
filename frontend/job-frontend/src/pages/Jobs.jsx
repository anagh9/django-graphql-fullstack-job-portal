import { useEffect, useState } from "react";
import { gql } from "graphql-request";
import { getClient } from "../api";
import Alert from "../components/Alert";

export default function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [alert, setAlert] = useState(null);

    const [resume, setResume] = useState(null);
    const [currentCtc, setCurrentCtc] = useState("");
    const [expectedCtc, setExpectedCtc] = useState("");
    const [noticePeriod, setNoticePeriod] = useState("");
    const [comments, setComments] = useState("");

    useEffect(() => {
        fetchJobs();
    }, []);

    useEffect(() => {
        if (alert) {
            const timer = setTimeout(() => setAlert(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [alert]);

    const fetchJobs = async () => {
        const client = getClient();

        const query = gql`
      query {
        allJobs {
          id
          title
          location
          minCtc
          maxCtc
        }
      }
    `;

        try {
            const res = await client.request(query);
            setJobs(res.allJobs);
        } catch (err) {
            setAlert({ message: "Failed to fetch jobs", type: "error" });
        }
    };

    const applyToJob = async () => {
        if (!resume) {
            setAlert({ message: "Please upload resume", type: "error" });
            return;
        }

        if (!currentCtc || !expectedCtc || !noticePeriod) {
            setAlert({ message: "Please fill all required fields", type: "error" });
            return;
        }

        const token = localStorage.getItem("token");

        const operations = {
            query: `
        mutation ($file: Upload!) {
          applyToJob(
            jobId: ${selectedJob.id},
            currentCtc: ${Number(currentCtc)},
            expectedCtc: ${Number(expectedCtc)},
            noticePeriod: ${Number(noticePeriod)},
            comments: "${comments || ""}",
            preferredInterviewDate: "2026-03-10",
            resume: $file
          ) {
            message
          }
        }
      `,
            variables: { file: null },
        };

        const map = {
            0: ["variables.file"],
        };

        const formData = new FormData();
        formData.append("operations", JSON.stringify(operations));
        formData.append("map", JSON.stringify(map));
        formData.append("0", resume);

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/graphql/",
                {
                    method: "POST",
                    headers: {
                        Authorization: `JWT ${token}`,
                    },
                    body: formData,
                }
            );

            const result = await response.json();

            if (result.errors) {
                setAlert({ message: result.errors[0].message, type: "error" });
            } else {
                setAlert({ message: "Application submitted successfully 🎉", type: "success" });
                closeModal();
            }
        } catch (err) {
            setAlert({ message: "Application failed", type: "error" });
        }
    };

    const closeModal = () => {
        setSelectedJob(null);
        setResume(null);
        setCurrentCtc("");
        setExpectedCtc("");
        setNoticePeriod("");
        setComments("");
    };

    return (
        <div className="p-8">
            <Alert
                message={alert?.message}
                type={alert?.type}
                onClose={() => setAlert(null)}
            />
            <h2 className="text-xl font-bold mb-6">Available Jobs</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {jobs.map((job) => (
                    <div
                        key={job.id}
                        className="bg-white p-4 shadow rounded"
                    >
                        <h3 className="font-bold text-lg">{job.title}</h3>
                        <p className="text-gray-600">{job.location}</p>
                        <p className="mt-2">
                            ₹{job.minCtc} - ₹{job.maxCtc}
                        </p>

                        <button
                            onClick={() => setSelectedJob(job)}
                            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                        >
                            Apply
                        </button>
                    </div>
                ))}
            </div>

            {/* MODAL */}
            {selectedJob && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
                        <h3 className="text-lg font-bold mb-4">
                            Apply for {selectedJob.title}
                        </h3>

                        <input
                            type="number"
                            className="border p-2 w-full mb-3"
                            placeholder="Current CTC"
                            value={currentCtc}
                            onChange={(e) => setCurrentCtc(e.target.value)}
                        />

                        <input
                            type="number"
                            className="border p-2 w-full mb-3"
                            placeholder="Expected CTC"
                            value={expectedCtc}
                            onChange={(e) => setExpectedCtc(e.target.value)}
                        />

                        <input
                            type="number"
                            className="border p-2 w-full mb-3"
                            placeholder="Notice Period (days)"
                            value={noticePeriod}
                            onChange={(e) => setNoticePeriod(e.target.value)}
                        />

                        <textarea
                            className="border p-2 w-full mb-3"
                            placeholder="Comments"
                            value={comments}
                            onChange={(e) => setComments(e.target.value)}
                        />

                        <input
                            type="file"
                            className="mb-4"
                            onChange={(e) => setResume(e.target.files[0])}
                        />

                        <div className="flex justify-between">
                            <button
                                onClick={closeModal}
                                className="bg-gray-400 text-white px-4 py-2 rounded"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={applyToJob}
                                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}