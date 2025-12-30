import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Plane, Hotel, MapPin, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { Trip } from '@/lib/store';
import { cn } from '@/lib/utils';

interface TripCardProps {
    trip: Trip;
    onClick?: () => void;
    compact?: boolean;
}

const TripCard = ({ trip, onClick, compact = false }: TripCardProps) => {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'upcoming': return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
            case 'completed': return 'bg-green-100 text-green-800 hover:bg-green-200';
            case 'planning': return 'bg-amber-100 text-amber-800 hover:bg-amber-200';
            default: return 'bg-slate-100 text-slate-800';
        }
    };

    return (
        <Card
            className={cn(
                "group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 border-slate-200",
                compact ? "flex flex-row h-32" : ""
            )}
            onClick={onClick}
        >
            {/* Image Section */}
            <div
                className={cn(
                    "bg-slate-200 relative",
                    compact ? "w-1/3 min-w-[120px]" : "h-48 w-full"
                )}
            >
                {trip.image ? (
                    <img
                        src={trip.image}
                        alt={trip.destination}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
                        <MapPin className="h-8 w-8" />
                    </div>
                )}

                {/* Overlay Badge for non-compact */}
                {!compact && (
                    <div className="absolute top-4 right-4">
                        <Badge className={cn("shadow-sm", getStatusColor(trip.status))}>
                            {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                        </Badge>
                    </div>
                )}
            </div>

            {/* Content Section */}
            <div className={cn("flex flex-col flex-grow", compact ? "justify-center" : "")}>
                <CardHeader className={cn("pb-2", compact ? "py-3 px-4" : "")}>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                                {trip.destination}
                            </CardTitle>
                            <CardDescription className="flex items-center space-x-2 mt-1 text-slate-500">
                                <CalendarIcon className="h-3.5 w-3.5" />
                                <span className="text-xs font-medium uppercase tracking-wide">
                                    {format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'MMM d, yyyy')}
                                </span>
                            </CardDescription>
                        </div>
                        {compact && (
                            <Badge className={cn("text-[10px] px-2 py-0.5", getStatusColor(trip.status))}>
                                {trip.status}
                            </Badge>
                        )}
                    </div>
                </CardHeader>

                <CardContent className={cn(compact ? "px-4 pb-3" : "pt-0")}>
                    {!compact && (
                        <div className="space-y-3 mt-2 mb-4">
                            {trip.bookings.slice(0, 2).map((booking, index) => (
                                <div key={index} className="flex items-center text-sm text-slate-600">
                                    <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center mr-3 border border-slate-100">
                                        {booking.type === 'flight' ? <Plane className="h-3 w-3" /> :
                                            booking.type === 'hotel' ? <Hotel className="h-3 w-3" /> :
                                                <MapPin className="h-3 w-3" />}
                                    </div>
                                    <span className="truncate">{booking.details}</span>
                                </div>
                            ))}
                            {trip.bookings.length > 2 && (
                                <p className="text-xs text-slate-400 pl-9">+{trip.bookings.length - 2} more items</p>
                            )}
                        </div>
                    )}

                    <div className="flex items-center justify-between border-t pt-3 mt-auto">
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase text-slate-400 font-semibold tracking-wider">Total</span>
                            <span className="font-bold text-slate-700">${trip.totalCost.toLocaleString()}</span>
                        </div>
                        <div className="rounded-full p-2 bg-slate-50 group-hover:bg-primary/10 transition-colors">
                            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-primary" />
                        </div>
                    </div>
                </CardContent>
            </div>
        </Card>
    );
};

export default TripCard;
