import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, Search, MapPin, Users, Plane, Hotel, Car } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const SearchWidget = () => {
    const navigate = useNavigate();
    const [searchType, setSearchType] = useState("flights");
    const [departureDate, setDepartureDate] = useState<Date>();
    const [returnDate, setReturnDate] = useState<Date>();
    const [fromLocation, setFromLocation] = useState("");
    const [toLocation, setToLocation] = useState("");
    const [guests, setGuests] = useState("1");

    const handleSearch = () => {
        const searchParams = new URLSearchParams({
            type: searchType,
            from: fromLocation,
            to: toLocation,
            departure: departureDate?.toISOString() || "",
            return: returnDate?.toISOString() || "",
            guests
        });
        navigate(`/search?${searchParams.toString()}`);
    };

    return (
        <div className="w-full bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden">
            <Tabs value={searchType} onValueChange={setSearchType} className="w-full">
                <div className="bg-slate-50 border-b px-6 pt-4">
                    <TabsList className="bg-transparent p-0 gap-6">
                        <TabsTrigger
                            value="flights"
                            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 pb-3 text-slate-500 hover:text-slate-800 transition-colors"
                        >
                            <div className="flex items-center space-x-2">
                                <Plane className="h-4 w-4" />
                                <span>Flights</span>
                            </div>
                        </TabsTrigger>
                        <TabsTrigger
                            value="hotels"
                            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 pb-3 text-slate-500 hover:text-slate-800 transition-colors"
                        >
                            <div className="flex items-center space-x-2">
                                <Hotel className="h-4 w-4" />
                                <span>Hotels</span>
                            </div>
                        </TabsTrigger>
                        <TabsTrigger
                            value="cars"
                            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 pb-3 text-slate-500 hover:text-slate-800 transition-colors"
                        >
                            <div className="flex items-center space-x-2">
                                <Car className="h-4 w-4" />
                                <span>Rentals</span>
                            </div>
                        </TabsTrigger>
                    </TabsList>
                </div>

                <div className="p-6">
                    <TabsContent value="flights" className="space-y-6 mt-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr] gap-4">
                            {/* From */}
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500">From</label>
                                <div className="relative group">
                                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                    <Input
                                        placeholder="City or Airport"
                                        value={fromLocation}
                                        onChange={(e) => setFromLocation(e.target.value)}
                                        className="pl-10 h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all"
                                    />
                                </div>
                            </div>

                            {/* To */}
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500">To</label>
                                <div className="relative group">
                                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                    <Input
                                        placeholder="City or Airport"
                                        value={toLocation}
                                        onChange={(e) => setToLocation(e.target.value)}
                                        className="pl-10 h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all"
                                    />
                                </div>
                            </div>

                            {/* Dates */}
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500">Dates</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className={cn(
                                                    "justify-start text-left font-normal h-12 px-3 bg-slate-50 border-slate-200 hover:bg-slate-100",
                                                    !departureDate && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
                                                <span className="truncate">{departureDate ? format(departureDate, "MMM d") : "Dep"}</span>
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar
                                                mode="single"
                                                selected={departureDate}
                                                onSelect={setDepartureDate}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>

                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className={cn(
                                                    "justify-start text-left font-normal h-12 px-3 bg-slate-50 border-slate-200 hover:bg-slate-100",
                                                    !returnDate && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
                                                <span className="truncate">{returnDate ? format(returnDate, "MMM d") : "Ret"}</span>
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar
                                                mode="single"
                                                selected={returnDate}
                                                onSelect={setReturnDate}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </div>

                            {/* Travelers / Search Button */}
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500">Travelers</label>
                                <div className="flex space-x-2">
                                    <Select value={guests} onValueChange={setGuests}>
                                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200">
                                            <Users className="mr-2 h-4 w-4" />
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="1">1 Person</SelectItem>
                                            <SelectItem value="2">2 People</SelectItem>
                                            <SelectItem value="3">3 People</SelectItem>
                                            <SelectItem value="4">4+ People</SelectItem>
                                        </SelectContent>
                                    </Select>

                                    <Button
                                        onClick={handleSearch}
                                        className="h-12 w-14 bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/20"
                                    >
                                        <Search className="h-5 w-5" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    {/* Hotels and Cars can share similar structure or be simplified for now */}
                    <TabsContent value="hotels" className="space-y-6 mt-0">
                        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500">Where to?</label>
                                <div className="relative group">
                                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                    <Input
                                        placeholder="Destination City"
                                        value={toLocation}
                                        onChange={(e) => setToLocation(e.target.value)}
                                        className="pl-10 h-12 bg-slate-50 border-slate-200"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500">Guests</label>
                                <Select value={guests} onValueChange={setGuests}>
                                    <SelectTrigger className="h-12 bg-slate-50 border-slate-200">
                                        <Users className="mr-2 h-4 w-4" />
                                        <SelectValue placeholder="Guests" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="1">1 Guest</SelectItem>
                                        <SelectItem value="2">2 Guests</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2 pt-6">
                                <Button onClick={handleSearch} className="w-full h-12 text-lg">Search Hotels</Button>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="cars" className="space-y-6 mt-0">
                        <div className="text-center py-8 text-slate-500">
                            <Car className="h-12 w-12 mx-auto mb-3 opacity-20" />
                            <p>Car rental search coming soon</p>
                        </div>
                    </TabsContent>
                </div>
            </Tabs>
        </div>
    );
};

export default SearchWidget;
