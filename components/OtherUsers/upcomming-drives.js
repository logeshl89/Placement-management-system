"use client";
import React, { useState } from 'react';

export default function JobPostingForm() {
    const [jobType, setJobType] = useState("Job");

    return (
        <form className="space-y-4 bg-white p-6 rounded shadow-md">
            <h2 className="text-2xl font-bold mb-4">Job Posting Form</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Job Title */}
                <label className="block">
                    <span className="font-semibold">Job Title</span>
                    <input type="text" name="jobTitle" placeholder="e.g., Software Engineer" className="w-full border border-gray-300 p-2 rounded mt-1" />
                </label>

                {/* Work Experience */}
                <label className="block">
                    <span className="font-semibold">Work Experience</span>
                    <input type="number" name="workExperience" placeholder="e.g., 3 years" className="w-full border border-gray-300 p-2 rounded mt-1" />
                </label>

                {/* Education */}
                <label className="block">
                    <span className="font-semibold">Education Requirements</span>
                    <input type="text" name="education" placeholder="e.g., Bachelor’s in Computer Science" className="w-full border border-gray-300 p-2 rounded mt-1" />
                </label>

                {/* Job Type */}
                <label className="block">
                    <span className="font-semibold">Type</span>
                    <select name="jobType" className="w-full border border-gray-300 p-2 rounded mt-1" onChange={(e) => setJobType(e.target.value)}>
                        <option value="Job">Job</option>
                        <option value="Intern">Intern</option>
                    </select>
                </label>

                {/* Internship Duration (conditional) */}
                {jobType === "Intern" && (
                    <label className="block">
                        <span className="font-semibold">Internship Duration</span>
                        <input type="text" name="internDuration" placeholder="e.g., 3 months" className="w-full border border-gray-300 p-2 rounded mt-1" />
                    </label>
                )}

                {/* Bond Information */}
                <label className="block">
                    <span className="font-semibold">Is it a Bond-Based Position?</span>
                    <select name="bond" className="w-full border border-gray-300 p-2 rounded mt-1">
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </label>

                {/* Application Method */}
                <label className="block">
                    <span className="font-semibold">Application Method</span>
                    <input type="text" name="applicationMethod" placeholder="e.g., Apply via company website" className="w-full border border-gray-300 p-2 rounded mt-1" />
                </label>
            </div>

            {/* Full-width sections */}
            <div className="grid grid-cols-1 gap-4 mt-4">
                {/* Job Description */}
                <label className="block">
                    <span className="font-semibold">Job Description</span>
                    <textarea name="jobDescription" placeholder="Provide a detailed job description here..." className="w-full border border-gray-300 p-2 rounded mt-1" rows="4"></textarea>
                </label>

                {/* Qualifications */}
                <label className="block">
                    <span className="font-semibold">Qualifications</span>
                    <textarea name="qualifications" placeholder="List required qualifications..." className="w-full border border-gray-300 p-2 rounded mt-1" rows="3"></textarea>
                </label>

                {/* Responsibilities */}
                <label className="block">
                    <span className="font-semibold">Responsibilities</span>
                    <textarea name="responsibilities" placeholder="Describe job responsibilities..." className="w-full border border-gray-300 p-2 rounded mt-1" rows="3"></textarea>
                </label>

                {/* Required Documents */}
                <label className="block">
                    <span className="font-semibold">Required Documents</span>
                    <textarea name="documents" placeholder="List any required documents..." className="w-full border border-gray-300 p-2 rounded mt-1" rows="2"></textarea>
                </label>

                {/* Physical and/or Mental Requirements */}
                <label className="block">
                    <span className="font-semibold">Physical and/or Mental Requirements</span>
                    <textarea name="requirements" placeholder="Specify any physical/mental requirements..." className="w-full border border-gray-300 p-2 rounded mt-1" rows="2"></textarea>
                </label>

                {/* Company Information */}
                <label className="block">
                    <span className="font-semibold">Company Information</span>
                    <textarea name="companyInfo" placeholder="Provide information about the company and its culture..." className="w-full border border-gray-300 p-2 rounded mt-1" rows="3"></textarea>
                </label>

                {/* Eligibility */}
                <label className="block">
                    <span className="font-semibold">Eligibility Criteria</span>
                    <textarea name="eligibility" placeholder="Specify eligibility criteria..." className="w-full border border-gray-300 p-2 rounded mt-1" rows="3"></textarea>
                </label>

                {/* Submit Button */}
                <button type="submit" className="w-full bg-blue-600 text-white font-semibold p-2 rounded mt-4">Submit Job Posting</button>
            </div>
        </form>
    );
}
