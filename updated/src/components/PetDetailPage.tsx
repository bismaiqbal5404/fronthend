import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { 
  Heart, 
  Share2, 
  MapPin, 
  Calendar, 
  User, 
  Phone, 
  MessageCircle, 
  Shield,
  Award,
  Clock
} from "lucide-react";

interface PetDetailPageProps {
  setCurrentPage: (page: string) => void;
}

export function PetDetailPage({ setCurrentPage }: PetDetailPageProps) {
  const pet = {
    id: 1,
    name: "Buddy",
    species: "Dog",
    breed: "Golden Retriever",
    age: "3 years",
    gender: "Male",
    weight: "65 lbs",
    location: "Downtown District",
    description: "Buddy is a loving, energetic Golden Retriever who adores children and other pets. He's been well-socialized and trained, making him the perfect addition to any family. Buddy loves long walks, playing fetch, and swimming. He's looking for an active family who can give him the love and exercise he needs.",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjByZXRyaWV2ZXJ8ZW58MXx8fHwxNzU5NzM4NzEyfDA&ixlib=rb-4.1.0&q=80&w=600",
    images: [
      "https://images.unsplash.com/photo-1552053831-71594a27632d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjByZXRyaWV2ZXJ8ZW58MXx8fHwxNzU5NzM4NzEyfDA&ixlib=rb-4.1.0&q=80&w=200",
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWJyYWRvciUyMGRvZ3xlbnwxfHx8fDE3NTk3Mzg3MTl8MA&ixlib=rb-4.1.0&q=80&w=200",
      "https://images.unsplash.com/photo-1551717743-49959800b1f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFnbGUlMjBkb2d8ZW58MXx8fHwxNzU5NzM4NzE2fDA&ixlib=rb-4.1.0&q=80&w=200"
    ],
    tags: ["Vaccinated", "House Trained", "Good with Kids", "Good with Pets", "Microchipped"],
    status: "Available",
    owner: {
      name: "Sarah Johnson",
      joinDate: "Member since 2022",
      rating: 4.9,
      reviews: 12,
      verified: true
    },
    healthInfo: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      lastVetVisit: "2 weeks ago"
    },
    personality: ["Friendly", "Energetic", "Loyal", "Playful", "Gentle"],
    careTips: [
      "Needs daily exercise (2+ hours)",
      "Enjoys swimming and water activities",
      "Good with children and other pets",
      "Regular grooming needed due to long coat",
      "Responds well to positive reinforcement training"
    ]
  };

  const relatedPets = [
    {
      id: 2,
      name: "Max",
      breed: "Labrador",
      age: "4 years",
      image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWJyYWRvciUyMGRvZ3xlbnwxfHx8fDE3NTk3Mzg3MTl8MA&ixlib=rb-4.1.0&q=80&w=300"
    },
    {
      id: 3,
      name: "Charlie",
      breed: "Beagle",
      age: "5 years", 
      image: "https://images.unsplash.com/photo-1551717743-49959800b1f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFnbGUlMjBkb2d8ZW58MXx8fHwxNzU5NzM4NzE2fDA&ixlib=rb-4.1.0&q=80&w=300"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button 
          variant="outline" 
          onClick={() => setCurrentPage('profiles')}
          className="mb-6"
        >
          ← Back to Pet Profiles
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <Card className="mb-6">
              <CardContent className="p-0">
                <div className="relative">
                  <div className="h-96 bg-gray-200 rounded-t-lg overflow-hidden">
                    <ImageWithFallback
                      src={pet.image}
                      alt={pet.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-colors">
                      <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                    </button>
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-50 transition-colors">
                      <Share2 className="w-5 h-5 text-gray-400 hover:text-blue-500" />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      {pet.status}
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex space-x-2 overflow-x-auto">
                    {pet.images.map((image, index) => (
                      <div key={index} className="flex-shrink-0 w-20 h-20 bg-gray-200 rounded-lg overflow-hidden cursor-pointer">
                        <ImageWithFallback
                          src={image}
                          alt={`${pet.name} ${index + 1}`}
                          className="w-full h-full object-cover hover:opacity-80 transition-opacity"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pet Details */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl">{pet.name}</CardTitle>
                    <p className="text-xl text-gray-600 mt-1">{pet.breed}</p>
                    <div className="flex items-center mt-2 text-gray-500">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{pet.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Age</span>
                        <p className="font-medium">{pet.age}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Gender</span>
                        <p className="font-medium">{pet.gender}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Weight</span>
                        <p className="font-medium">{pet.weight}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Species</span>
                        <p className="font-medium">{pet.species}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">About {pet.name}</h3>
                  <p className="text-gray-600 leading-relaxed">{pet.description}</p>
                </div>

                {/* Tags */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Special Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {pet.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Personality */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Personality Traits</h3>
                  <div className="flex flex-wrap gap-2">
                    {pet.personality.map((trait, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Health Info */}
                <div>
                  <h3 className="font-semibold mb-3">Health Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <Shield className={`w-5 h-5 mr-2 ${pet.healthInfo.vaccinated ? 'text-green-500' : 'text-gray-400'}`} />
                      <span className="text-sm">Vaccinated</span>
                    </div>
                    <div className="flex items-center">
                      <Shield className={`w-5 h-5 mr-2 ${pet.healthInfo.spayedNeutered ? 'text-green-500' : 'text-gray-400'}`} />
                      <span className="text-sm">Spayed/Neutered</span>
                    </div>
                    <div className="flex items-center">
                      <Shield className={`w-5 h-5 mr-2 ${pet.healthInfo.microchipped ? 'text-green-500' : 'text-gray-400'}`} />
                      <span className="text-sm">Microchipped</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 mr-2 text-gray-500" />
                      <span className="text-sm">Last vet visit: {pet.healthInfo.lastVetVisit}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Care Tips */}
            <Card>
              <CardHeader>
                <CardTitle>Care Tips for {pet.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {pet.careTips.map((tip, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-600">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Owner Info */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Owner Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                    <User className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <div className="flex items-center">
                      <h4 className="font-semibold">{pet.owner.name}</h4>
                      {pet.owner.verified && (
                        <Shield className="w-4 h-4 text-green-500 ml-1" />
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{pet.owner.joinDate}</p>
                  </div>
                </div>
                <div className="flex items-center mb-4">
                  <Award className="w-4 h-4 text-yellow-500 mr-1" />
                  <span className="text-sm">{pet.owner.rating} rating • {pet.owner.reviews} reviews</span>
                </div>
                <div className="space-y-2">
                  <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-white">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Contact Owner
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                  Adopt {pet.name}
                </Button>
                <Button variant="outline" className="w-full">
                  Schedule Visit
                </Button>
                <Button variant="outline" className="w-full">
                  Ask Questions
                </Button>
              </CardContent>
            </Card>

            {/* Related Pets */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Pets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {relatedPets.map((relatedPet) => (
                    <div key={relatedPet.id} className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={relatedPet.image}
                          alt={relatedPet.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium">{relatedPet.name}</h4>
                        <p className="text-sm text-gray-500">{relatedPet.breed}</p>
                        <p className="text-sm text-gray-500">{relatedPet.age}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
