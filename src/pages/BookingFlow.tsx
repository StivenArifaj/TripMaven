import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Plane, Hotel, Car, CreditCard, Shield, CheckCircle } from "lucide-react";
import PageLayout from '@/components/shared/PageLayout';
import { useAppStore } from '@/lib/store';

const BookingFlow = () => {
  const { type, id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addTrip } = useAppStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
    agreeTerms: false,
    paymentMethod: 'card'
  });

  const { item, searchParams } = location.state || {};

  if (!item) return <div>Invalid Booking Session</div>;

  const getTotalPrice = () => {
    // Mock Calculation
    return type === 'hotels' ? item.price * 3 : item.price;
  };

  const handleComplete = async () => {
    setIsProcessing(true);
    // Simulate API process
    setTimeout(() => {
      const newTrip = {
        id: Math.random().toString(36).substr(2, 9),
        destination: type === 'flights' ? searchParams.to : item.name,
        startDate: searchParams.departure || new Date().toISOString(),
        endDate: searchParams.return || new Date(Date.now() + 86400000 * 3).toISOString(),
        status: 'upcoming',
        totalCost: getTotalPrice(),
        image: item.image || "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800",
        bookings: [
          {
            type: type as any,
            details: type === 'flights' ? `${item.airline} ${item.departure}` : item.name,
            status: 'confirmed',
            cost: getTotalPrice()
          }
        ]
      };

      // Add to Zustand Store
      addTrip(newTrip as any);

      setIsProcessing(false);
      navigate('/booking-confirmation', {
        state: {
          item,
          type,
          formData,
          totalPrice: getTotalPrice(),
          bookingId: newTrip.id
        }
      });
    }, 2000);
  };

  return (
    <PageLayout>
      <div className="bg-slate-50 min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stepper */}
          <div className="mb-12">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 top-1/2 w-full h-1 bg-slate-200 -z-0"></div>
              {[1, 2, 3].map((step) => (
                <div key={step} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-500 ${step <= currentStep ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500'}`}>
                  {step < currentStep ? <CheckCircle className="h-6 w-6" /> : step}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs font-semibold uppercase text-slate-500">
              <span>Passenger Info</span>
              <span>Payment</span>
              <span>Confirmation</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle>
                    {currentStep === 1 && "Who's traveling?"}
                    {currentStep === 2 && "How would you like to pay?"}
                    {currentStep === 3 && "Review and Book"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {currentStep === 1 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>First Name</Label>
                        <Input value={formData.firstName} onChange={e => setFormData({ ...formData, firstName: e.target.value })} placeholder="e.g. John" />
                      </div>
                      <div className="space-y-2">
                        <Label>Last Name</Label>
                        <Input value={formData.lastName} onChange={e => setFormData({ ...formData, lastName: e.target.value })} placeholder="e.g. Doe" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Email Address</Label>
                        <Input value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="john@example.com" />
                      </div>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <RadioGroup value={formData.paymentMethod} onValueChange={v => setFormData({ ...formData, paymentMethod: v })}>
                      <div className="flex items-center space-x-2 border p-4 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex items-center cursor-pointer flex-1">
                          <CreditCard className="h-5 w-5 mr-3 text-slate-600" />
                          <div className="flex-1">
                            <span className="block font-semibold">Credit Card</span>
                            <span className="text-xs text-slate-500">Safe and secure transfer</span>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  )}

                  {currentStep === 3 && (
                    <div className="space-y-4">
                      <div className="bg-slate-50 p-4 rounded-lg space-y-2 text-sm text-slate-600">
                        <div className="flex justify-between">
                          <span>Traveler</span>
                          <span className="font-medium text-slate-900">{formData.firstName} {formData.lastName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Contact</span>
                          <span className="font-medium text-slate-900">{formData.email}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Payment</span>
                          <span className="font-medium text-slate-900">Credit Card ending in ****</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 pt-4">
                        <Checkbox checked={formData.agreeTerms} onCheckedChange={(c: any) => setFormData({ ...formData, agreeTerms: c })} id="terms" />
                        <Label htmlFor="terms" className="text-xs text-slate-500 leading-normal">
                          I agree to the <a href="#" className="underline">Terms and Conditions</a> and <a href="#" className="underline">Privacy Policy</a> of TripMaven.
                        </Label>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between pt-4">
                    {currentStep > 1 && <Button variant="ghost" onClick={() => setCurrentStep(c => c - 1)}>Back</Button>}
                    <div className="ml-auto">
                      {currentStep < 3 ? (
                        <Button onClick={() => setCurrentStep(c => c + 1)} className="px-8">Continue</Button>
                      ) : (
                        <Button onClick={handleComplete} disabled={!formData.agreeTerms || isProcessing} className="px-8 bg-green-600 hover:bg-green-700">
                          {isProcessing ? "Processing..." : "Complete Booking"}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Summary Sidebar */}
            <div className="space-y-6">
              <Card className="bg-slate-900 text-white border-none">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg">Trip Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm text-slate-400 uppercase font-semibold mb-1">Itinerary</div>
                    <div className="font-bold text-lg">
                      {type === 'flights' ? `${searchParams.from} to ${searchParams.to}` : item.name}
                    </div>
                    {type === 'flights' && <div className="text-sm text-slate-300">{item.airline} • {item.departure}</div>}
                  </div>

                  <Separator className="bg-slate-700" />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-slate-300">
                      <span>Base Fare</span>
                      <span>${item.price}</span>
                    </div>
                    <div className="flex justify-between text-sm text-slate-300">
                      <span>Taxes</span>
                      <span>$29</span>
                    </div>
                    <Separator className="bg-slate-700 my-2" />
                    <div className="flex justify-between font-bold text-xl">
                      <span>Total</span>
                      <span>${getTotalPrice() + 29}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex items-center justify-center space-x-2 text-slate-500 text-xs">
                <Shield className="h-3 w-3" />
                <span>Secure SSL Encryption</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default BookingFlow;
