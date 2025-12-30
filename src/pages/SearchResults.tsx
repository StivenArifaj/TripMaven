import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plane, Hotel, Car, Star, MapPin, Filter, ArrowRight, Loader2 } from "lucide-react";
import { format } from "date-fns";
import PageLayout from '@/components/shared/PageLayout';
import { useAppStore } from '@/lib/store';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("price");
  const [loading, setLoading] = useState(true);

  const searchType = searchParams.get('type') || 'flights';
  const fromLocation = searchParams.get('from') || 'Anywhere';
  const toLocation = searchParams.get('to') || 'Anywhere';
  const departureDate = searchParams.get('departure');
  const returnDate = searchParams.get('return');
  const guests = searchParams.get('guests') || '1';

  // Mock data state
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      if (searchType === 'flights') {
        setResults([
          {
            id: 1,
            airline: "SkyLine Airways",
            departure: "08:30",
            arrival: "11:45",
            duration: "3h 15m",
            price: 299,
            stops: "Non-stop",
            aircraft: "Boeing 737",
            logo: "QA"
          },
          {
            id: 2,
            airline: "Global Wings",
            departure: "14:20",
            arrival: "18:10",
            duration: "3h 50m",
            price: 245,
            stops: "1 stop",
            aircraft: "Airbus A320",
            logo: "BA"
          },
          {
            id: 3,
            airline: "Express Air",
            departure: "19:15",
            arrival: "22:35",
            duration: "3h 20m",
            price: 189,
            stops: "Non-stop",
            aircraft: "Boeing 737",
            logo: "DL"
          }
        ]);
      } else if (searchType === 'hotels') {
        setResults([
          {
            id: 1,
            name: "Grand Plaza Hotel",
            rating: 4.8,
            price: 350,
            amenities: ["Spa", "Pool", "Gym", "Rooftop Bar"],
            location: "Downtown",
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop"
          },
          {
            id: 2,
            name: "Boutique Suites",
            rating: 4.5,
            price: 220,
            amenities: ["Free WiFi", "Breakfast", "City View"],
            location: "City Center",
            image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=800&auto=format&fit=crop"
          },
          {
            id: 3,
            name: "Coastal Resort",
            rating: 4.9,
            price: 550,
            amenities: ["Ocean View", "Private Beach", "All Inclusive"],
            location: "Beachfront",
            image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop"
          }
        ]);
      } else {
        setResults([]); // No car results for now
      }
      setLoading(false);
    }, 1500);
  }, [searchType, fromLocation, toLocation]);

  const handleBooking = (item: any) => {
    navigate(`/booking/${searchType}/${item.id}`, {
      state: { item, searchParams: Object.fromEntries(searchParams) }
    });
  };

  return (
    <PageLayout>
      <div className="bg-slate-900 py-12 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">
            {searchType === 'hotels' ? `Hotels in ${toLocation}` : `Flights from ${fromLocation} to ${toLocation}`}
          </h1>
          <div className="flex flex-wrap gap-4 text-slate-300 text-sm">
            <span className="bg-white/10 px-3 py-1 rounded-full">
              {departureDate ? format(new Date(departureDate), 'MMM d, yyyy') : 'Any Date'}
              {returnDate && ` - ${format(new Date(returnDate), 'MMM d, yyyy')}`}
            </span>
            <span className="bg-white/10 px-3 py-1 rounded-full">
              {guests} {parseInt(guests) === 1 ? 'Guest' : 'Guests'}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Filters Sidebar */}
          <div className="w-full lg:w-64 space-y-6">
            <div className="flex items-center justify-between lg:hidden">
              <h2 className="font-semibold">Filters</h2>
              <Button variant="outline" size="sm"><Filter className="h-4 w-4 mr-2" /> Filter</Button>
            </div>
            <div className="hidden lg:block space-y-6">
              <div>
                <h3 className="font-semibold mb-3">Sort By</h3>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price">Price (Low to High)</SelectItem>
                    <SelectItem value="duration">Duration</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {/* Add more filters here dynamically based on type */}
            </div>
          </div>

          {/* Results List */}
          <div className="flex-1 space-y-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
                <p className="text-slate-500">Searching specifically for you...</p>
              </div>
            ) : results.length > 0 ? (
              results.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-all duration-300 border-slate-200 overflow-hidden group">
                  <CardContent className="p-0">
                    {searchType === 'flights' ? (
                      <div className="flex flex-col md:flex-row">
                        <div className="p-6 flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-700">
                              {item.airline.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-bold text-slate-900">{item.departure} — {item.arrival}</div>
                              <div className="text-sm text-slate-500">{item.airline}</div>
                            </div>
                          </div>
                          <div className="text-center md:text-left">
                            <div className="text-slate-900 font-medium">{item.duration}</div>
                            <div className="text-xs text-slate-400">{fromLocation.substring(0, 3).toUpperCase()} - {toLocation.substring(0, 3).toUpperCase()}</div>
                          </div>
                          <div className="flex justify-between items-center md:justify-end gap-4">
                            <div className="text-right">
                              <div className="text-2xl font-bold text-slate-900">${item.price}</div>
                              <div className="text-xs text-slate-500">per person</div>
                            </div>
                            <Button onClick={() => handleBooking(item)} className="bg-primary hover:bg-primary/90">
                              Select <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ) : searchType === 'hotels' ? (
                      <div className="flex flex-col md:flex-row h-full md:h-56">
                        <div className="w-full md:w-64 relative bg-slate-200">
                          <img src={item.image} alt={item.name} className="absolute inset-0 w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 p-6 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="text-xl font-bold text-slate-900">{item.name}</h3>
                                <div className="flex items-center text-slate-500 text-sm mt-1">
                                  <MapPin className="h-3 w-3 mr-1" /> {item.location}
                                </div>
                              </div>
                              <div className="flex items-center bg-slate-100 px-2 py-1 rounded text-sm font-semibold text-slate-700">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" /> {item.rating}
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-4">
                              {item.amenities.slice(0, 3).map((a: string, i: number) => (
                                <Badge key={i} variant="secondary" className="font-normal text-xs">{a}</Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex justify-between items-end mt-4">
                            <div>
                              <div className="text-2xl font-bold text-slate-900">${item.price}</div>
                              <div className="text-sm text-slate-500">per night</div>
                            </div>
                            <Button onClick={() => handleBooking(item)}>View Deal</Button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-6">No results</div>
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-20 bg-white rounded-lg shadow-sm border border-slate-100">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">No results found</h3>
                <p className="text-slate-500">Try adjusting your filters or dates.</p>
                <Button variant="link" onClick={() => navigate('/')}>Clear Search</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default SearchResults;
