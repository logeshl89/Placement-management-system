'use client';

import React, { useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { useTable } from 'react-table';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

// Sample data with added details
const students = [
    { name: 'Alice', skills: ['JavaScript', 'React'], department: 'Computer Science', email: 'alice@example.com', profile: '/profile/alice' },
    { name: 'Bob', skills: ['JavaScript', 'Node.js'], department: 'IT', email: 'bob@example.com', profile: '/profile/bob' },
    { name: 'Charlie', skills: ['Python', 'Machine Learning'], department: 'AI', email: 'charlie@example.com', profile: '/profile/charlie' },
    { name: 'David', skills: ['Java', 'Spring Boot'], department: 'Software Engineering', email: 'david@example.com', profile: '/profile/david' },
    { name: 'Eve', skills: ['JavaScript', 'Python'], department: 'Computer Science', email: 'eve@example.com', profile: '/profile/eve' },
    { name: 'Frank', skills: ['React', 'Node.js'], department: 'Web Development', email: 'frank@example.com', profile: '/profile/frank' }
];

// Skills count for chart
const skillsCount = students.reduce((acc, student) => {
    student.skills.forEach(skill => {
        acc[skill] = (acc[skill] || 0) + 1;
    });
    return acc;
}, {});

const SkillChart = () => {
    const [selectedSkill, setSelectedSkill] = useState(null);

    // Data for pie chart
    const pieData = {
        labels: Object.keys(skillsCount),
        datasets: [
            {
                data: Object.values(skillsCount),
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF',
                    '#FF9F40'
                ]
            }
        ]
    };


    // Filtered students based on selected skill
    const filteredStudents = selectedSkill
        ? students.filter(student => student.skills.includes(selectedSkill))
        : students;

    // Export to CSV
    const exportToCSV = () => {
        const csvContent = [
            ['Name', 'Skills', 'Department', 'Email'],
            ...filteredStudents.map(student => [
                student.name,
                student.skills.join(', '),
                student.department,
                student.email
            ])
        ]
            .map(row => row.join(','))
            .join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'students_data.csv');
        link.click();
    };

    // Table columns and data setup
    const columns = React.useMemo(
        () => [
            { Header: 'Name', accessor: 'name' },
            { Header: 'Skills', accessor: 'skills' },
            { Header: 'Department', accessor: 'department' },
            { Header: 'Email', accessor: 'email' },
            {
                Header: 'View Profile',
                accessor: 'profile',
                Cell: ({ cell: { value } }) => (
                    <a href={value} className="text-blue-500 hover:underline">View Profile</a>
                )
            }
        ],
        []
    );
    const data = React.useMemo(
        () => filteredStudents.map(student => ({
            ...student,
            skills: student.skills.join(', ')
        })),
        [filteredStudents]
    );
    const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } = useTable({
        columns,
        data
    });
    const pieOptions = {
        onClick: (event, elements) => {
            if (elements.length > 0) {
                const index = elements[0].index;
                setSelectedSkill(pieData.labels[index]);
            }
        },
        plugins: {
            legend: {
                display: true,
                position: 'right'
            }
        },
        maintainAspectRatio: false,
        aspectRatio: 1.5, // Adjust as needed; higher value reduces size
    };

    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Skill Distribution</h2>

            <div className="flex justify-center mb-6">
                <div style={{width: '250px', height: '250px'}}> {/* Adjust width/height as needed */}
                    <Pie data={pieData} options={pieOptions}/>
                </div>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-center">
                {selectedSkill ? `Students with ${selectedSkill}` : 'All Students'}
            </h3>

            <div className="flex justify-center mb-4">
                <button onClick={exportToCSV} className="px-4 py-2 bg-blue-500 text-white rounded">
                    Export to CSV
                </button>
            </div>

            <div className="flex justify-center">
                <table {...getTableProps()} className="w-full max-w-3xl border-collapse border border-gray-300">
                    <thead>
                    {headerGroups.map(headerGroup => (
                        // eslint-disable-next-line react/jsx-key
                        <tr {...headerGroup.getHeaderGroupProps()} className="bg-gray-200">
                            {headerGroup.headers.map(column => (
                                // eslint-disable-next-line react/jsx-key
                                <th {...column.getHeaderProps()} className="p-2 border border-gray-300 text-left">
                                    {column.render('Header')}
                                </th>
                            ))}
                        </tr>
                    ))}
                    </thead>
                    <tbody {...getTableBodyProps()}>
                    {rows.map(row => {
                        prepareRow(row);
                        return (
                            // eslint-disable-next-line react/jsx-key
                            <tr {...row.getRowProps()} className="hover:bg-gray-100">
                                {row.cells.map(cell => (
                                    // eslint-disable-next-line react/jsx-key
                                    <td {...cell.getCellProps()} className="p-2 border border-gray-300">
                                        {cell.render('Cell')}
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SkillChart;
