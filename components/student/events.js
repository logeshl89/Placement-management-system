
const eventsData = [
    {
        title: "Career Fair",
        date: "Next Week",
        description: "Meet with various companies and explore job opportunities.",
        image: "https://via.placeholder.com/300x200?text=Career+Fair", // Replace with actual image URL
    },
    {
        title: "Resume Workshop",
        date: "Tomorrow",
        description: "Learn how to create an effective resume for your job search.",
        image: "https://via.placeholder.com/300x200?text=Resume+Workshop", // Replace with actual image URL
    },
];

export default function Events() {
    return (
        <div className="space-y-4 p-6">
            <h2 className="text-2xl font-bold">Upcoming Events</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {eventsData.map((event, index) => (
                    <div key={index} className="bg-white rounded-lg shadow overflow-hidden">
                        <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="font-bold text-lg ">{event.title}</h3>
                            <p className="text-gray-600">Date: {event.date}</p>
                            <p className="mt-2">{event.description}</p>
                            <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">
                                Register
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}