"use client"
import { useState } from 'react';

const placementsData = [
    {
        company: "Tech Solutions Inc.",
        status: "Applications Open",
        position: "Software Developer",
        eligibility: "70% throughout academics, no active backlogs",
        type: "job",
        stipend: null,
        ctc: "8 LPA",
        bond: "No bond"
    },
    {
        company: "Global Innovations Ltd.",
        status: "Interviews Next Month",
        position: "Data Analyst",
        eligibility: "65% throughout academics, proficiency in SQL",
        type: "job",
        stipend: null,
        ctc: "6 LPA",
        bond: "No bond"
    },
    {
        company: "Creative Minds",
        status: "Applications Open",
        position: "Internship",
        eligibility: "60% throughout academics, knowledge of design tools",
        type: "internship",
        stipend: "10,000 INR/month",
        ctc: null,
        bond: "No bond"
    },
    {
        company: "Future Tech",
        status: "Interviews Next Month",
        position: "Internship",
        eligibility: "65% throughout academics, programming skills",
        type: "internship",
        stipend: "15,000 INR/month",
        ctc: null,
        bond: "No bond"
    }
];

export default function Placements() {
    const [filter, setFilter] = useState('all');

    const filteredPlacements = placementsData.filter(placement => {
        return filter === 'all' || placement.type === filter;
    });

    return (
        <div className="space-y-4 p-6">
            <h2 className="text-2xl font-bold">Placement Opportunities</h2>
            <div className="flex space-x-4 mb-4">
                <button
                    className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
                    onClick={() => setFilter('all')}
                >
                    All
                </button>
                <button
                    className={`px-4 py-2 rounded ${filter === 'internship' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
                    onClick={() => setFilter('internship')}
                >
                    Internships
                </button>
                <button
                    className={`px-4 py-2 rounded ${filter === 'job' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
                    onClick={() => setFilter('job')}
                >
                    Jobs
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPlacements.map((placement, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg shadow">
                        <h3 className="font-bold">{placement.company}</h3>
                        <p>Status: {placement.status}</p>
                        <p>Position: {placement.position}</p>
                        <p>Eligibility: {placement.eligibility}</p>
                        {placement.type === 'internship' && placement.stipend && (
                            <p>Stipend: {placement.stipend}</p>
                        )}
                        {placement.type === 'job' && placement.ctc && (
                            <p>CTC: {placement.ctc}</p>
                        )}
                        <p>Bond: {placement.bond}</p>
                        <button className="mt-2 px-4 py-2 bg-red-500 text-white rounded">
                            Register
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}