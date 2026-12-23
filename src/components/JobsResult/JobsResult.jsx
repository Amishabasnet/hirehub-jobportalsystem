import { ArrowUpDown, Search } from "lucide-react";
import { useState, useMemo } from "react";
import JobCard from "../JobCard/JobCard";

function JobsResult({ jobs, searchTerm, setSearchTerm }){
    const [sortBy, setSortBy] = useState("default");

    const sortedJobs = useMemo(() => {
        const result = [...jobs];

        if (sortBy === "title") {
            result.sort((a, b) =>
            a.title.localeCompare(b.title))
        }

        if (sortBy === "salary-low") {
            result.sort((a, b) => {
                const salaryA =  Number(a.salary.match(/[\d,]+/)?.[0].replaceAll(",", "")) || 0;

                const salaryB = Number(b.salary.match(/[\d,]+/)?.[0].replaceAll(",", "")) || 0;

                return salaryA - salaryB;
            })
        }

        if (sortBy === "salary-high") {
            result.sort((a, b) => {
                const salaryA = Number(a.salary.match(/[\d,]+/)?.[0].replaceAll(",", "")) || 0;

                const salaryB = Number(b.salary.match(/[\d,]+/)?.[0].replaceAll(",", "")) || 0;

                return salaryB - salaryA;
            })
        }
        return result;
    }, [jobs, sortBy]);

    return (
        <div className="job-results">

            <div className="job-results-top">

                <div className="job-results-heading">
                    <h2>Available Jobs</h2>

                    <p>Showing {sortedJobs.length} jobs {sortedJobs.length !== 1 ? "s" : ""}</p>
                </div>

                <div className="job-results-controls">

                    <div className="job-results-search">
                        <Search size={16}/>

                        <input type="text"
                        placeholder="Search jobs, companies..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)} />
                    </div>

                    <div className="job-results-sory">
                        <ArrowUpDown size={16} />

                        <select value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}>

                            <option value="default">Default</option>
                            <option value="title">Job Title</option>
                            <option value="salary-low">Salary: Low to High</option>
                            <option value="salary-high">Salary: High to Low</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="job-results-list">

                {sortedJobs.length > 0 ? (
                    sortedJobs.map((job) => (
                        <JobCard key={job.id} job={job}/>
                    ))
                    ): (
                        <div className="no-jobs-found">
                            <Search size={36} />
                            <h3>No jobs found</h3>

                            <p>
                                Try changing your search or filters.
                            </p>
                        </div>
                    )}
            </div>
        </div>
    )
}
export default JobsResult;