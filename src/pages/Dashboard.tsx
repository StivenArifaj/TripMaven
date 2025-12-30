import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Plane, Hotel, Car, MapPin, Calendar as CalendarIcon, DollarSign, Plus, Clock, Loader2 } from "lucide-react";
import PageLayout from '@/components/shared/PageLayout';
import TripCard from '@/components/shared/TripCard';
import { useAppStore } from '@/lib/store';

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const { user, trips, isLoading } = useAppStore();

  const upcomingTrips = trips.filter(trip => trip.status === 'upcoming');
  const pastTrips = trips.filter(trip => trip.status === 'completed');
  const plannedTrips = trips.filter(trip => trip.status === 'planning');

  if (!user) {
    return (
      <PageLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Please Sign In</h2>
          <p className="text-slate-500 mb-8">You need to be signed in to view your dashboard.</p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="bg-slate-50 min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user.name.split(' ')[0]}!</h1>
              <p className="text-slate-500 mt-1">Here's what's happening with your travel plans.</p>
            </div>
            <Button onClick={() => navigate('/search')} className="bg-primary hover:bg-primary/90 shadow-md">
              <Plus className="h-4 w-4 mr-2" />
              New Adventure
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <Card className="border-none shadow-sm bg-white/50 hover:bg-white transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">Upcoming Trips</CardTitle>
                <div className="h-8 w-8 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <CalendarIcon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-800">{upcomingTrips.length}</div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white/50 hover:bg-white transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">Places Visited</CardTitle>
                <div className="h-8 w-8 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                  <MapPin className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-800">{pastTrips.length}</div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white/50 hover:bg-white transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">Total Spent</CardTitle>
                <div className="h-8 w-8 bg-amber-50 rounded-full flex items-center justify-center text-amber-600">
                  <DollarSign className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-800">${trips.reduce((sum, trip) => sum + trip.totalCost, 0).toLocaleString()}</div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white/50 hover:bg-white transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">In Planning</CardTitle>
                <div className="h-8 w-8 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                  <Clock className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-800">{plannedTrips.length}</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-8">
              <Tabs defaultValue="upcoming" className="w-full">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Your Itineraries</h2>
                  <TabsList className="bg-slate-100">
                    <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                    <TabsTrigger value="planning">Planning</TabsTrigger>
                    <TabsTrigger value="past">History</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="upcoming" className="space-y-6 animate-in fade-in-50 duration-500">
                  {isLoading ? (
                    <div className="flex justify-center p-8"><Loader2 className="animate-spin text-primary" /></div>
                  ) : upcomingTrips.length > 0 ? (
                    upcomingTrips.map((trip) => (
                      <TripCard key={trip.id} trip={trip} onClick={() => console.log('View trip', trip.id)} />
                    ))
                  ) : (
                    <EmptyState message="No upcoming trips scheduled." actionLabel="Plan a Trip" onAction={() => navigate('/search')} />
                  )}
                </TabsContent>

                <TabsContent value="planning" className="space-y-6 animate-in fade-in-50 duration-500">
                  {plannedTrips.length > 0 ? (
                    plannedTrips.map((trip) => (
                      <TripCard key={trip.id} trip={trip} onClick={() => console.log('View trip', trip.id)} />
                    ))
                  ) : (
                    <EmptyState message="No trips in planning." actionLabel="Start Planning" onAction={() => navigate('/search')} />
                  )}
                </TabsContent>

                <TabsContent value="past" className="space-y-6 animate-in fade-in-50 duration-500">
                  {pastTrips.length > 0 ? (
                    pastTrips.map((trip) => (
                      <TripCard key={trip.id} trip={trip} onClick={() => console.log('View trip', trip.id)} />
                    ))
                  ) : (
                    <EmptyState message="No past trips found." />
                  )}
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Calendar */}
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Travel Calendar</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border-none"
                  />
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="border-none shadow-sm bg-primary/5 border border-primary/10">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start bg-white hover:bg-slate-50 border-primary/10 text-slate-700">
                    <Plane className="h-4 w-4 mr-3 text-primary" />
                    Book Flight
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-white hover:bg-slate-50 border-primary/10 text-slate-700">
                    <Hotel className="h-4 w-4 mr-3 text-primary" />
                    Find Hotel
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-white hover:bg-slate-50 border-primary/10 text-slate-700">
                    <Car className="h-4 w-4 mr-3 text-primary" />
                    Rent Car
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

const EmptyState = ({ message, actionLabel, onAction }: { message: string, actionLabel?: string, onAction?: () => void }) => (
  <div className="text-center py-12 bg-white rounded-xl border border-slate-100 border-dashed">
    <p className="text-slate-500 mb-4">{message}</p>
    {actionLabel && (
      <Button variant="outline" onClick={onAction}>{actionLabel}</Button>
    )}
  </div>
);

export default Dashboard;
