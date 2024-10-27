import { Button } from "@/components/ui/button";

const newsData = [
    {
        title: "New AI Model Revolutionizes Natural Language Processing",
        date: "October 10, 2023",
        description: "A groundbreaking AI model has been released, promising to enhance the capabilities of natural language processing applications.",
        image: "https://via.placeholder.com/300x200?text=AI+Model", // Replace with actual image URL
        link: "#", // Replace with actual article link
    },
    {
        title: "Tech Giants Invest in Quantum Computing",
        date: "October 8, 2023",
        description: "Major technology companies are pouring resources into quantum computing research, aiming to unlock new possibilities.",
        image: "https://via.placeholder.com/300x200?text=Quantum+Computing", // Replace with actual image URL
        link: "#", // Replace with actual article link
    },
    {
        title: "Cybersecurity Threats on the Rise",
        date: "October 5, 2023",
        description: "Recent reports indicate a significant increase in cybersecurity threats, prompting calls for better security measures.",
        image: "https://via.placeholder.com/300x200?text=Cybersecurity", // Replace with actual image URL
        link: "#", // Replace with actual article link
    },
];

export default function News() {
    return (
        <div className="space-y-4 p-6">
            <h2 className="text-2xl font-bold">Technology News</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {newsData.map((news, index) => (
                    <div key={index} className="bg-white rounded-lg shadow overflow-hidden">
                        <img src={news.image} alt={news.title} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="font-bold text-lg">{news.title}</h3>
                            <p className="text-gray-600">{news.date}</p>
                            <p className="mt-2">{news.description}</p>
                            <Button className="mt-4">
                                <a href={news.link} target="_blank" rel="noopener noreferrer">Read More</a>
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}