import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, Search, Filter, MapPin, Calendar } from "lucide-react";

interface PetProfilesPageProps {
  setCurrentPage: (page: string) => void;
}

export function PetProfilesPage({ setCurrentPage }: PetProfilesPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState("all");
  const [selectedAge, setSelectedAge] = useState("all");
  const [selectedGender, setSelectedGender] = useState("all");

  const petProfiles = [
    {
      id: 1,
      name: "Buddy",
      species: "Dog",
      breed: "Golden Retriever",
      age: "3 years",
      gender: "Male",
      location: "Downtown",
      description: "Friendly and energetic dog looking for a loving family.",
      image: "https://images.unsplash.com/photo-1552053831-71594a27632d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjByZXRyaWV2ZXJ8ZW58MXx8fHwxNzU5NzM4NzEyfDA&ixlib=rb-4.1.0&q=80&w=400",
      tags: ["Vaccinated", "House Trained", "Good with Kids"],
      status: "Available"
    },
    {
      id: 2,
      name: "Luna",
      species: "Cat",
      breed: "Persian",
      age: "2 years",
      gender: "Female",
      location: "Uptown",
      description: "Calm and affectionate cat who loves to cuddle.",
      image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzaWFuJTIwY2F0fGVufDF8fHx8MTc1OTczODcxNHww&ixlib=rb-4.1.0&q=80&w=400",
      tags: ["Spayed", "Indoor Cat", "Quiet"],
      status: "Available"
    },
    {
      id: 3,
      name: "Charlie",
      species: "Dog",
      breed: "Beagle",
      age: "5 years",
      gender: "Male",
      location: "Midtown",
      description: "Loyal companion with a gentle temperament.",
      image: "https://images.unsplash.com/photo-1551717743-49959800b1f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFnbGUlMjBkb2d8ZW58MXx8fHwxNzU5NzM4NzE2fDA&ixlib=rb-4.1.0&q=80&w=400",
      tags: ["Neutered", "Senior Friendly", "Walks Well"],
      status: "Available"
    },
    {
      id: 4,
      name: "Bella",
      species: "Cat",
      breed: "Siamese",
      age: "1 year",
      gender: "Female",
      location: "East Side",
      description: "Playful kitten full of energy and curiosity.",
      image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWFtZXNlJTIwY2F0fGVufDF8fHx8MTc1OTczODcxN3ww&ixlib=rb-4.1.0&q=80&w=400",
      tags: ["Playful", "Young", "Healthy"],
      status: "Available"
    },
    {
      id: 5,
      name: "Max",
      species: "Dog",
      breed: "Labrador",
      age: "4 years",
      gender: "Male",
      location: "West Side",
      description: "Active dog who loves swimming and playing fetch.",
      image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWJyYWRvciUyMGRvZ3xlbnwxfHx8fDE3NTk3Mzg3MTl8MA&ixlib=rb-4.1.0&q=80&w=400",
      tags: ["Active", "Loves Water", "Trained"],
      status: "Pending"
    },
    {
      id: 6,
      name: "Whiskers",
      species: "Cat",
      breed: "Maine Coon",
      age: "6 years",
      gender: "Male",
      location: "North End",
      description: "Large, gentle cat with a majestic personality.",
      image: "https://images.unsplash.com/photo-1571566882372-1598d88abd90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWluZSUyMGNvb24lMjBjYXR8ZW58MXx8fHwxNzU5NzM4NzIwfDA&ixlib=rb-4.1.0&q=80&w=400",
      tags: ["Large Breed", "Gentle", "Mature"],
      status: "Available"
    }
  ];

  const filteredPets = petProfiles.filter(pet => {
    const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pet.breed.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecies = selectedSpecies === "all" || pet.species.toLowerCase() === selectedSpecies;
    const matchesAge = selectedAge === "all" || 
                      (selectedAge === "young" && parseInt(pet.age) <= 2) ||
                      (selectedAge === "adult" && parseInt(pet.age) > 2 && parseInt(pet.age) <= 5) ||
                      (selectedAge === "senior" && parseInt(pet.age) > 5);
    const matchesGender = selectedGender === "all" || pet.gender.toLowerCase() === selectedGender;
    
    return matchesSearch && matchesSpecies && matchesAge && matchesGender;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Pet Profiles</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover amazing pets looking for loving homes. Connect with pet owners and find your perfect companion.
          </p>
        </div>

        {/* Filter Bar */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search by name or breed..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={selectedSpecies} onValueChange={setSelectedSpecies}>
                <SelectTrigger>
                  <SelectValue placeholder="Species" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Species</SelectItem>
                  <SelectItem value="dog">Dogs</SelectItem>
                  <SelectItem value="cat">Cats</SelectItem>
                  <SelectItem value="bird">Birds</SelectItem>
                  <SelectItem value="rabbit">Rabbits</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedAge} onValueChange={setSelectedAge}>
                <SelectTrigger>
                  <SelectValue placeholder="Age" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ages</SelectItem>
                  <SelectItem value="young">Young (0-2 years)</SelectItem>
                  <SelectItem value="adult">Adult (3-5 years)</SelectItem>
                  <SelectItem value="senior">Senior (6+ years)</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedGender} onValueChange={setSelectedGender}>
                <SelectTrigger>
                  <SelectValue placeholder="Gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genders</SelectItem>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Showing {filteredPets.length} of {petProfiles.length} pets
          </p>
          <Button variant="outline" className="flex items-center">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </Button>
        </div>

        {/* Pet Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPets.map((pet) => (
            <Card key={pet.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="relative">
                <div className="h-64 bg-gray-200 rounded-t-lg overflow-hidden">
                  <ImageWithFallback
                    src={pet.image}
                    alt={pet.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="absolute top-4 right-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    pet.status === 'Available' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {pet.status}
                  </div>
                </div>
                <button className="absolute top-4 left-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors">
                  <Heart className="w-4 h-4 text-gray-400 hover:text-red-500" />
                </button>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{pet.name}</h3>
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="w-4 h-4 mr-1" />
                    {pet.location}
                  </div>
                </div>
                <p className="text-gray-600 mb-2">{pet.breed} • {pet.age} • {pet.gender}</p>
                <p className="text-gray-600 text-sm mb-4">{pet.description}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {pet.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Button 
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-white"
                  onClick={() => setCurrentPage('pet-detail')}
                >
                  View Profile
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" className="border-yellow-400 text-yellow-600 hover:bg-yellow-50">
            Load More Pets
          </Button>
        </div>
      </div>
    </div>
  );
}
