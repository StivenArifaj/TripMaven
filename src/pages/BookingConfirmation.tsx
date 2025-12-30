import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Download, Home, ArrowRight } from "lucide-react";
import PageLayout from '@/components/shared/PageLayout';

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingId, item, totalPrice } = location.state || {};

  if (!bookingId) return <div className="p-8 text-center">Invalid Request <Button onClick={() => navigate('/')} className="ml-4">Go Home</Button></div>;

  return (
    <PageLayout>
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="max-w-xl w-full text-center p-8 shadow-xl border-none">
          <CardContent className="space-y-8 pt-6">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-in zoom-in duration-500">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Booking Confirmed!</h1>
              <p className="text-slate-500">Your trip is all set. We've sent the details to your email.</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-left space-y-4">
              <div className="flex justify-between items-center pb-4 border-b">
                <span className="text-slate-500">Booking Reference</span>
                <span className="font-mono font-bold text-slate-900 tracking-wider text-lg">{bookingId}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Total Paid</span>
                <span className="font-bold text-slate-900">${totalPrice}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button onClick={() => navigate('/dashboard')} className="w-full h-12 text-lg bg-slate-900 hover:bg-slate-800">
                View in My Trips <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" className="w-full h-12">
                <Download className="mr-2 h-4 w-4" /> Download Ticket
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
};

export default BookingConfirmation;
