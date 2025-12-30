import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, MapPin, Users, Globe, Shield, Star, Award, Compass } from "lucide-react";
import PageLayout from '@/components/shared/PageLayout';
import SearchWidget from '@/components/shared/SearchWidget';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const navigate = useNavigate();

  return (
    <PageLayout>
      {/* Hero Section */}
      <div className="relative bg-slate-900 pb-32 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-700 via-slate-900 to-black"></div>
          <div className="absolute -top-[500px] -right-[500px] w-[1000px] h-[1000px] rounded-full bg-primary mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-[20%] -left-[200px] w-[600px] h-[600px] rounded-full bg-purple-900 mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Curating the World's <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200">Finest Journeys</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 font-light leading-relaxed">
              Experience travel reimagined. From exclusive flights to hand-picked luxury accommodations, TripMaven is your personal gateway to the extraordinary.
            </p>
            <div className="flex justify-center space-x-4">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 font-semibold px-8">
                Explore Deals
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 px-8">
                How it Works
              </Button>
            </div>
          </div>

          {/* Search Widget */}
          <div className="relative z-10 max-w-5xl mx-auto transform -mb-48">
            <SearchWidget />
          </div>
        </div>
      </div>

      {/* Spacing for Search Widget Overlap */}
      <div className="h-24 bg-slate-50"></div>

      {/* Featured Destinations (Visual Polish) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Trending Destinations</h2>
              <p className="text-slate-500">Curated locations for your next adventure</p>
            </div>
            <Button variant="ghost" className="text-primary group">
              View All <Search className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Santorini, Greece", img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800&auto=format&fit=crop", price: "$1,200" },
              { name: "Kyoto, Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop", price: "$1,850" },
              { name: "Amalfi Coast, Italy", img: "https://images.unsplash.com/photo-1633321088355-d0f81f5c6b69?q=80&w=800&auto=format&fit=crop", price: "$1,450" },
              { name: "Bali, Indonesia", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop", price: "$950" },
            ].map((dest, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden aspect-[3/4] cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
                <img src={dest.img} alt={dest.name} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-xl font-bold mb-1">{dest.name}</h3>
                  <p className="text-sm opacity-90 font-medium">From {dest.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us (Redesigned) */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">The TripMaven Standard</h2>
            <p className="text-slate-500 max-w-2xl mx-auto mt-4">We are committed to providing an exceptional travel planning experience with transparent pricing and premium support.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform duration-300">
                <Globe className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Global Connectivity</h3>
              <p className="text-slate-500 leading-relaxed">Access to over 500 airlines and 1 million properties worldwide, curated for quality and comfort.</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 text-amber-600 group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Secure Booking</h3>
              <p className="text-slate-500 leading-relaxed">State-of-the-art security for all transactions and instant confirmations for peace of mind.</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 group-hover:scale-110 transition-transform duration-300">
                <Compass className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Concierge Support</h3>
              <p className="text-slate-500 leading-relaxed">24/7 dedicated support team to assist you before, during, and after your journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to Start Your Journey?</h2>
          <p className="text-xl text-slate-300 mb-10">Join thousands of travelers who trust TripMaven for their most memorable adventures.</p>
          <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-6 text-lg font-semibold h-auto" onClick={() => navigate('/search')}>
            Plan Your Trip Now
          </Button>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
