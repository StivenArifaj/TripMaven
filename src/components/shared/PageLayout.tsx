import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Plane, Menu, X, User as UserIcon } from "lucide-react";
import { Link } from 'react-router-dom';
import { useAppStore } from '@/lib/store';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface PageLayoutProps {
    children: React.ReactNode;
    showFooter?: boolean;
}

const PageLayout = ({ children, showFooter = true }: PageLayoutProps) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, login, logout } = useAppStore();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const handleSignOut = () => {
        logout();
        navigate('/');
    };

    const handleSignIn = () => {
        // Mock login for now
        login({
            name: "Stive User",
            email: "stive@example.com",
            avatar: "https://github.com/shadcn.png"
        });
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
            {/* Navbar */}
            <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                                <Plane className="h-6 w-6 text-primary" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-primary transition-colors">TripMaven</span>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center space-x-6">
                            <Link to="/search?type=flights">
                                <Button variant="ghost" className="text-slate-600 hover:text-primary hover:bg-slate-100">Flights</Button>
                            </Link>
                            <Link to="/search?type=hotels">
                                <Button variant="ghost" className="text-slate-600 hover:text-primary hover:bg-slate-100">Hotels</Button>
                            </Link>
                            <Link to="/dashboard">
                                <Button variant="ghost" className="text-slate-600 hover:text-primary hover:bg-slate-100">My Trips</Button>
                            </Link>

                            {user ? (
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                                            <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                                                <AvatarImage src={user.avatar} alt={user.name} />
                                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-56" align="end" forceMount>
                                        <DropdownMenuLabel className="font-normal">
                                            <div className="flex flex-col space-y-1">
                                                <p className="text-sm font-medium leading-none">{user.name}</p>
                                                <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                                            </div>
                                        </DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={() => navigate('/dashboard')}>Dashboard</DropdownMenuItem>
                                        <DropdownMenuItem>Settings</DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={handleSignOut} className="text-red-600 focus:text-red-600">
                                            Sign out
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            ) : (
                                <Button onClick={handleSignIn} className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all hover:scale-105">
                                    Sign In
                                </Button>
                            )}
                        </nav>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden border-t bg-white">
                        <div className="space-y-1 px-4 py-3">
                            <Button variant="ghost" className="w-full justify-start" onClick={() => navigate('/search?type=flights')}>Flights</Button>
                            <Button variant="ghost" className="w-full justify-start" onClick={() => navigate('/search?type=hotels')}>Hotels</Button>
                            <Button variant="ghost" className="w-full justify-start" onClick={() => navigate('/dashboard')}>My Trips</Button>
                            {user ? (
                                <>
                                    <div className="px-4 py-2 border-t mt-2">
                                        <div className="flex items-center space-x-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={user.avatar} />
                                                <AvatarFallback>U</AvatarFallback>
                                            </Avatar>
                                            <div className="text-sm">
                                                <p className="font-medium">{user.name}</p>
                                                <p className="text-xs text-muted-foreground">{user.email}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <Button variant="ghost" className="w-full justify-start text-red-600" onClick={handleSignOut}>Sign Out</Button>
                                </>
                            ) : (
                                <Button className="w-full mt-4" onClick={handleSignIn}>Sign In</Button>
                            )}
                        </div>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            {showFooter && (
                <footer className="bg-slate-900 text-slate-300 py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center space-x-2">
                                <Plane className="h-6 w-6 text-primary-foreground" />
                                <span className="text-xl font-bold text-white">TripMaven</span>
                            </div>
                            <p className="text-sm leading-relaxed">
                                Your premium travel concierge. We make booking flights, hotels, and adventures seamless and elegant.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">Explore</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/search" className="hover:text-white transition-colors">Flights</Link></li>
                                <li><Link to="/search" className="hover:text-white transition-colors">Hotels</Link></li>
                                <li><Link to="/search" className="hover:text-white transition-colors">Car Rentals</Link></li>
                                <li><Link to="/search" className="hover:text-white transition-colors">Vacation Packages</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">Support</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
                            <p className="text-sm mb-4">Subscribe for exclusive deals and travel inspiration.</p>
                            <div className="flex space-x-2">
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="bg-slate-800 border-none rounded-md px-4 py-2 text-sm w-full focus:ring-1 focus:ring-primary"
                                />
                                <Button size="sm" className="bg-primary hover:bg-primary/90">Join</Button>
                            </div>
                        </div>
                    </div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-sm">
                        © {new Date().getFullYear()} TripMaven. All rights reserved.
                    </div>
                </footer>
            )}
        </div>
    );
};

export default PageLayout;
