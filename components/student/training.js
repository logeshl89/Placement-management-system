import { Button } from "@/components/ui/button";

const trainingData = [
    {
        title: "Technical Skills",
        description: "Access training materials for various programming languages and frameworks.",
        image: "https://via.placeholder.com/300x200?text=Technical+Skills", // Replace with actual image URL
        completed: false, // Change to true if the training is completed
    },
    {
        title: "Aptitude Training",
        description: "Practice aptitude questions and improve your problem-solving skills.",
        image: "https://via.placeholder.com/300x200?text=Aptitude+Training", // Replace with actual image URL
        completed: false, // Change to true if the training is completed
    },
];

export default function Training() {
    return (
        <div className="space-y-4 p-6">
            <h2 className="text-2xl font-bold">Training Resources</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {trainingData.map((training, index) => (
                    <div key={index} className="bg-white rounded-lg shadow overflow-hidden">
                        <img src={training.image} alt={training.title} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="font-bold text-lg">{training.title}</h3>
                            <p className="mt-2">{training.description}</p>
                            <div className="mt-4 flex space-x-2">
                                <Button className="flex-1">Access Content</Button>
                                {training.completed ? (
                                    <Button className="flex-1 bg-green-500 text-white">Completed</Button>
                                ) : (
                                    <Button className="flex-1">Start Training</Button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}