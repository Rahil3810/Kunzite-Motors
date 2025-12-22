'use client';

import { useState, useEffect } from 'react';
import carsData from '../src/data/cars.json';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Car, Search, LogOut, User, Plus, Edit, Trash2, Phone, Mail, MapPin, Fuel, Calendar, Gauge, Settings } from 'lucide-react';

export default function App() {
  const ALL = "__all__";
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [filters, setFilters] = useState({ brands: [], cities: [], fuelTypes: [], years: [] });
  const [selectedCar, setSelectedCar] = useState(null);
  const [user, setUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isPostCarOpen, setIsPostCarOpen] = useState(false);
  const [isEditCarOpen, setIsEditCarOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [loading, setLoading] = useState(true);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState(ALL);
  const [selectedCity, setSelectedCity] = useState(ALL);
  const [selectedFuelType, setSelectedFuelType] = useState(ALL);
  const [selectedYear, setSelectedYear] = useState(ALL);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  
  // Form states
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [carForm, setCarForm] = useState({
    brand: '', model: '', year: '', price: '', fuelType: ALL, transmission: ALL,
    kmDriven: '', city: '', ownership: ALL, description: '', images: []
  });
  
  useEffect(() => {
    // Initialize from static demo data (no backend calls)
    setCars(carsData);
    setFilteredCars(carsData);
    const brands = Array.from(new Set(carsData.map(c => c.brand))).filter(Boolean).sort();
    const cities = Array.from(new Set(carsData.map(c => c.city))).filter(Boolean).sort();
    const fuelTypes = Array.from(new Set(carsData.map(c => c.fuelType || c.fuel))).filter(Boolean).sort();
    const years = Array.from(new Set(carsData.map(c => c.year))).filter(Boolean).sort((a,b) => b-a);
    setFilters({ brands, cities, fuelTypes, years });
    setLoading(false);
  }, []);

  // Load demo auth state from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('demo_current_user');
      if (raw) {
        setUser(JSON.parse(raw));
      }
    } catch (e) {
      // ignore
    }
  }, []);
  
  useEffect(() => {
    applyFilters();
  }, [cars, searchTerm, selectedBrand, selectedCity, selectedFuelType, selectedYear, priceRange]);
  
  // Removed server API calls — using static `carsData` for demo/verification.
  
  const applyFilters = () => {
    let filtered = [...cars];
    
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(car => 
        (car.brand || '').toLowerCase().includes(q) ||
        (car.model || '').toLowerCase().includes(q) ||
        (car.city || '').toLowerCase().includes(q)
      );
    }
    
    if (selectedBrand !== ALL) {
      filtered = filtered.filter(car => car.brand === selectedBrand);
    }
    
    if (selectedCity !== ALL) {
      filtered = filtered.filter(car => car.city === selectedCity);
    }
    
    if (selectedFuelType !== ALL) {
      filtered = filtered.filter(car => car.fuelType === selectedFuelType);
    }
    
    if (selectedYear !== ALL) {
      filtered = filtered.filter(car => car.year === parseInt(selectedYear));
    }
    
    if (priceRange.min) {
      filtered = filtered.filter(car => car.price >= parseInt(priceRange.min));
    }
    
    if (priceRange.max) {
      filtered = filtered.filter(car => car.price <= parseInt(priceRange.max));
    }
    
    setFilteredCars(filtered);
  };
  
  const handleAuth = async (e) => {
    e.preventDefault();
    // Demo auth using localStorage (no backend)
    const usersRaw = localStorage.getItem('demo_users');
    const users = usersRaw ? JSON.parse(usersRaw) : [];

    if (authMode === 'register') {
      if (!authForm.email || !authForm.password || !authForm.name) {
        alert('Please provide name, email and password to sign up.');
        return;
      }
      const exists = users.find(u => u.email === authForm.email.toLowerCase());
      if (exists) {
        alert('An account with this email already exists. Please sign in.');
        return;
      }
      const newUser = { id: `user-${Date.now()}`, name: authForm.name, email: authForm.email.toLowerCase(), password: authForm.password, phone: authForm.phone || '' };
      users.push(newUser);
      localStorage.setItem('demo_users', JSON.stringify(users));
      localStorage.setItem('demo_current_user', JSON.stringify({ id: newUser.id, name: newUser.name, email: newUser.email }));
      setUser({ id: newUser.id, name: newUser.name, email: newUser.email });
      setIsAuthOpen(false);
      setAuthForm({ name: '', email: '', password: '', phone: '' });
      alert('Account created. You are signed in (demo).');
      return;
    }

    // Login
    const found = users.find(u => u.email === (authForm.email || '').toLowerCase() && u.password === authForm.password);
    if (!found) {
      alert('Invalid email or password (demo).');
      return;
    }
    localStorage.setItem('demo_current_user', JSON.stringify({ id: found.id, name: found.name, email: found.email }));
    setUser({ id: found.id, name: found.name, email: found.email });
    setIsAuthOpen(false);
    setAuthForm({ name: '', email: '', password: '', phone: '' });
  };
  
  const handleLogout = () => {
    localStorage.removeItem('demo_current_user');
    setUser(null);
  };
  
  const handlePostCar = async (e) => {
    e.preventDefault();
    // Demo: posting is simulated locally (no backend). Add to local state.
    const newCar = {
      _id: `car-${Date.now()}`,
      id: `car-${Date.now()}`,
      brand: carForm.brand || 'Brand',
      model: carForm.model || 'Model',
      name: `${carForm.brand || 'Brand'} ${carForm.model || 'Model'}`,
      year: parseInt(carForm.year) || 2020,
      price: parseInt(carForm.price) || 500000,
      fuelType: carForm.fuelType || 'Petrol',
      transmission: carForm.transmission || 'Manual',
      kmDriven: parseInt(carForm.kmDriven) || 0,
      city: carForm.city || 'City',
      ownership: carForm.ownership || 'First Owner',
      images: carForm.images.length > 0 ? carForm.images : ['https://images.unsplash.com/photo-1628573044443-a41b85b6f630?crop=entropy&cs=srgb&fm=jpg&q=85'],
      sellerName: user?.name || 'Demo Seller',
      sellerPhone: user?.phone || '+91 9000000000',
      sellerEmail: user?.email || 'demo@kunzite.local',
      userId: user?.id || 'demo-user',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      description: carForm.description || ''
    };
    setCars(prev => [newCar, ...prev]);
    setFilteredCars(prev => [newCar, ...prev]);
    setIsPostCarOpen(false);
    setCarForm({ brand: '', model: '', year: '', price: '', fuelType: '', transmission: '', kmDriven: '', city: '', ownership: '', description: '', images: [] });
    alert('Demo: car added locally');
  };
  
  const handleEditCar = async (e) => {
    e.preventDefault();
    // Demo edit: update locally
    setCars(prev => prev.map(c => (c.id === selectedCar.id || c._id === selectedCar._id) ? { ...c, ...carForm, year: parseInt(carForm.year) || c.year, price: parseInt(carForm.price) || c.price, kmDriven: parseInt(carForm.kmDriven) || c.kmDriven } : c));
    setFilteredCars(prev => prev.map(c => (c.id === selectedCar.id || c._id === selectedCar._id) ? { ...c, ...carForm } : c));
    setIsEditCarOpen(false);
    setSelectedCar(null);
    alert('Demo: car updated locally');
  };
  
  const handleDeleteCar = async (carId) => {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    // Demo delete: remove locally
    setCars(prev => prev.filter(c => (c.id || c._id) !== carId));
    setFilteredCars(prev => prev.filter(c => (c.id || c._id) !== carId));
    setSelectedCar(null);
    alert('Demo: car removed locally');
  };
  
  const openEditDialog = (car) => {
    setSelectedCar(car);
    setCarForm({
      brand: car.brand,
      model: car.model,
      year: car.year.toString(),
      price: car.price.toString(),
      fuelType: car.fuelType,
      transmission: car.transmission,
      kmDriven: car.kmDriven.toString(),
      city: car.city,
      ownership: car.ownership,
      description: car.description,
      images: car.images
    });
    setIsEditCarOpen(true);
  };
  
  const formatPrice = (price) => {
    return `₹${(price / 100000).toFixed(2)}L`;
  };
  
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedBrand(ALL);
    setSelectedCity(ALL);
    setSelectedFuelType(ALL);
    setSelectedYear(ALL);
    setPriceRange({ min: '', max: '' });
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-slate-900 to-slate-700 rounded-lg">
                <Car className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-900">Kunzite Motors</h1>
                <p className="text-xs text-slate-500 hidden sm:block">Private Limited</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 md:gap-4">
              <div className="hidden md:flex flex-col items-end text-xs text-slate-600">
                <a href="mailto:kunzitemotors@gmail.com" className="hover:text-slate-900">kunzitemotors@gmail.com</a>
                <div className="flex gap-2">
                  <span>+91 9187148611</span>
                </div>
              </div>
              
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="text-sm text-slate-700 text-right mr-2">
                    <div className="font-semibold">Hi, {user.name}</div>
                    <div className="text-xs text-slate-500">{user.email}</div>
                  </div>
                  {user && (
                    <Button onClick={() => setIsPostCarOpen(true)} size="sm" className="bg-slate-900 hover:bg-slate-800">
                      <Plus className="h-4 w-4 mr-1" /> List Car
                    </Button>
                  )}
                  <Button onClick={handleLogout} variant="outline" size="sm">
                    <LogOut className="h-4 w-4 mr-1" /> Logout
                  </Button>
                </div>
              ) : (
                <Button onClick={() => setIsAuthOpen(true)} size="sm" className="bg-slate-900 hover:bg-slate-800">
                  <User className="h-4 w-4 mr-1" /> Sign in
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Find Your Perfect Car</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Browse through our collection of quality used cars across India</p>
        </div>
        
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Search by brand, model, or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
            </div>
            
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Brand" />
              </SelectTrigger>
              <SelectContent>
                  <SelectItem value={ALL}>All Brands</SelectItem>
                  {filters.brands.map(brand => (
                    <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                  ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="City" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Cities</SelectItem>
                {filters.cities.map(city => (
                  <SelectItem key={city} value={city}>{city}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Select value={selectedFuelType} onValueChange={setSelectedFuelType}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Fuel Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Fuel Types</SelectItem>
                {filters.fuelTypes.map(fuel => (
                  <SelectItem key={fuel} value={fuel}>{fuel}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Years</SelectItem>
                {filters.years.map(year => (
                  <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Input
              type="number"
              placeholder="Min Price (₹)"
              value={priceRange.min}
              onChange={(e) => setPriceRange({...priceRange, min: e.target.value})}
              className="h-11"
            />
            
            <Input
              type="number"
              placeholder="Max Price (₹)"
              value={priceRange.max}
              onChange={(e) => setPriceRange({...priceRange, max: e.target.value})}
              className="h-11"
            />
            
            <Button onClick={clearFilters} variant="outline" className="h-11">
              Clear Filters
            </Button>
          </div>
        </div>
        
        {/* Results Count */}
        <div className="mb-6">
          <p className="text-slate-600">
            Showing <span className="font-semibold text-slate-900">{filteredCars.length}</span> of <span className="font-semibold">{cars.length}</span> cars
          </p>
        </div>
        
        {/* Cars Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-slate-900 border-r-transparent"></div>
            <p className="mt-4 text-slate-600">Loading cars...</p>
          </div>
        ) : filteredCars.length === 0 ? (
          <div className="text-center py-20">
            <Car className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <p className="text-xl text-slate-600">No cars found matching your criteria</p>
            <Button onClick={clearFilters} variant="outline" className="mt-4">Clear Filters</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map((car) => (
              <Card key={car.id || car._id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-slate-200">
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={car.images[0]}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <span className="text-lg font-bold text-slate-900">{formatPrice(car.price)}</span>
                  </div>
                </div>
                
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl">{car.brand} {car.model}</CardTitle>
                  <CardDescription className="text-base">{car.year} • {car.ownership}</CardDescription>
                </CardHeader>
                
                <CardContent className="pb-3">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Fuel className="h-4 w-4" />
                      <span>{car.fuelType}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Settings className="h-4 w-4" />
                      <span>{car.transmission}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Gauge className="h-4 w-4" />
                      <span>{(car.kmDriven / 1000).toFixed(0)}k km</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin className="h-4 w-4" />
                      <span>{car.city}</span>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter className="flex gap-2 pt-3 border-t">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="flex-1" onClick={() => setSelectedCar(car)}>
                        View Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl">{car.brand} {car.model}</DialogTitle>
                        <DialogDescription>{car.year} • {formatPrice(car.price)}</DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-6">
                        <div className="relative h-80 rounded-lg overflow-hidden bg-slate-100">
                          <img src={car.images[0]} alt={`${car.brand} ${car.model}`} className="w-full h-full object-cover" />
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="space-y-1">
                            <p className="text-sm text-slate-500 flex items-center gap-2">
                              <Calendar className="h-4 w-4" /> Year
                            </p>
                            <p className="font-semibold">{car.year}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-slate-500 flex items-center gap-2">
                              <Fuel className="h-4 w-4" /> Fuel
                            </p>
                            <p className="font-semibold">{car.fuelType}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-slate-500 flex items-center gap-2">
                              <Settings className="h-4 w-4" /> Transmission
                            </p>
                            <p className="font-semibold">{car.transmission}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-slate-500 flex items-center gap-2">
                              <Gauge className="h-4 w-4" /> KM Driven
                            </p>
                            <p className="font-semibold">{car.kmDriven.toLocaleString()} km</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-slate-500 flex items-center gap-2">
                              <MapPin className="h-4 w-4" /> Location
                            </p>
                            <p className="font-semibold">{car.city}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-slate-500">Ownership</p>
                            <p className="font-semibold">{car.ownership}</p>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2 text-lg">Description</h4>
                          <p className="text-slate-600 leading-relaxed">{car.description}</p>
                        </div>
                        
                        <div className="border-t pt-4">
                          <h4 className="font-semibold mb-3 text-lg">Seller Information</h4>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-slate-600">
                              <User className="h-4 w-4" />
                              <span>{car.sellerName}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                              <Phone className="h-4 w-4" />
                              <a href={`tel:${car.sellerPhone}`} className="hover:text-slate-900">{car.sellerPhone}</a>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                              <Mail className="h-4 w-4" />
                              <a href={`mailto:${car.sellerEmail}`} className="hover:text-slate-900">{car.sellerEmail}</a>
                            </div>
                          </div>
                        </div>
                        
                        {user && car.userId === user.id && (
                          <div className="flex gap-2 pt-4 border-t">
                            <Button onClick={() => { setSelectedCar(null); openEditDialog(car); }} variant="outline" className="flex-1">
                              <Edit className="h-4 w-4 mr-2" /> Edit Listing
                            </Button>
                            <Button onClick={() => handleDeleteCar(car.id || car._id)} variant="destructive" className="flex-1">
                              <Trash2 className="h-4 w-4 mr-2" /> Delete
                            </Button>
                          </div>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button onClick={() => window.open('https://rzp.io/l/demo-hosted-link', '_blank')} className="flex-1 bg-amber-500 hover:bg-amber-600 text-white">
                    Book Now
                  </Button>
                  
                  {user && car.userId === user.id && (
                    <>
                      <Button onClick={() => openEditDialog(car)} variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button onClick={() => handleDeleteCar(car.id || car._id)} variant="ghost" size="icon" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-20">
        <div className="container mx-auto px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Car className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Kunzite Motors</h3>
                  <p className="text-sm text-slate-400">Private Limited</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm">Your trusted partner for quality used cars across India</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  kunzitemotors@gmail.com
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  +91 918748611
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  +91 9187148611
                </p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <a href="/about-us" className="block text-slate-400 hover:text-white transition-colors">About Us</a>
                <a href="/privacy-policy" className="block text-slate-400 hover:text-white transition-colors">Privacy Policy</a>
                <a href="/terms-and-conditions" className="block text-slate-400 hover:text-white transition-colors">Terms &amp; Conditions</a>
                <a href="/refund-policy" className="block text-slate-400 hover:text-white transition-colors">Refund Policy</a>
                <a href="/contact" className="block text-slate-400 hover:text-white transition-colors">Contact</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2024 Kunzite Motors Private Limited. All rights reserved.</p>
            <p className="mt-2">Payments on this site are collected only as described below: <strong>Payment 1</strong> — Booking / Reservation Amount; <strong>Payment 2</strong> — Inspection / Documentation Fee. Final vehicle purchase, ownership transfer, and the remaining payment are completed offline between buyer and seller.</p>
          </div>
        </div>
      </footer>
      
      {/* Auth Dialog */}
      <Dialog open={isAuthOpen} onOpenChange={setIsAuthOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{authMode === 'login' ? 'Sign in' : 'Sign up'}</DialogTitle>
            <DialogDescription>
              {authMode === 'login' ? 'Sign in to list and manage your car listings' : 'Create an account to start listing your car'}
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleAuth} className="space-y-4">
            {authMode === 'register' && (
              <div>
                <Label>Name</Label>
                <Input
                  value={authForm.name}
                  onChange={(e) => setAuthForm({...authForm, name: e.target.value})}
                  required
                />
              </div>
            )}
            
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={authForm.email}
                onChange={(e) => setAuthForm({...authForm, email: e.target.value})}
                required
              />
            </div>
            
            <div>
              <Label>Password</Label>
              <Input
                type="password"
                value={authForm.password}
                onChange={(e) => setAuthForm({...authForm, password: e.target.value})}
                required
              />
            </div>
            
            {authMode === 'register' && (
              <div>
                <Label>Phone (Optional)</Label>
                <Input
                  value={authForm.phone}
                  onChange={(e) => setAuthForm({...authForm, phone: e.target.value})}
                />
              </div>
            )}
            
            <DialogFooter>
              <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800">
                {authMode === 'login' ? 'Sign in' : 'Sign up'}
              </Button>
            </DialogFooter>
          </form>
          
          <div className="text-center text-sm">
            <button
              type="button"
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              className="text-slate-600 hover:text-slate-900"
            >
              {authMode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Post Car Dialog */}
      <Dialog open={isPostCarOpen} onOpenChange={setIsPostCarOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Post Your Car</DialogTitle>
            <DialogDescription>Fill in the details to list your car for sale</DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handlePostCar} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Brand</Label>
                <Input value={carForm.brand} onChange={(e) => setCarForm({...carForm, brand: e.target.value})} required />
              </div>
              <div>
                <Label>Model</Label>
                <Input value={carForm.model} onChange={(e) => setCarForm({...carForm, model: e.target.value})} required />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Year</Label>
                <Input type="number" value={carForm.year} onChange={(e) => setCarForm({...carForm, year: e.target.value})} required />
              </div>
              <div>
                <Label>Price (₹)</Label>
                <Input type="number" value={carForm.price} onChange={(e) => setCarForm({...carForm, price: e.target.value})} required />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Fuel Type</Label>
                <Select value={carForm.fuelType} onValueChange={(value) => setCarForm({...carForm, fuelType: value})} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select fuel type" />
                  </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={ALL}>Select fuel type</SelectItem>
                      <SelectItem value="Petrol">Petrol</SelectItem>
                      <SelectItem value="Diesel">Diesel</SelectItem>
                      <SelectItem value="CNG">CNG</SelectItem>
                      <SelectItem value="Electric">Electric</SelectItem>
                    </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Transmission</Label>
                <Select value={carForm.transmission} onValueChange={(value) => setCarForm({...carForm, transmission: value})} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select transmission" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL}>Select transmission</SelectItem>
                    <SelectItem value="Manual">Manual</SelectItem>
                    <SelectItem value="Automatic">Automatic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>KM Driven</Label>
                <Input type="number" value={carForm.kmDriven} onChange={(e) => setCarForm({...carForm, kmDriven: e.target.value})} required />
              </div>
              <div>
                <Label>City</Label>
                <Input value={carForm.city} onChange={(e) => setCarForm({...carForm, city: e.target.value})} required />
              </div>
            </div>
            
            <div>
              <Label>Ownership</Label>
              <Select value={carForm.ownership} onValueChange={(value) => setCarForm({...carForm, ownership: value})} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select ownership" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>Select ownership</SelectItem>
                  <SelectItem value="First Owner">First Owner</SelectItem>
                  <SelectItem value="Second Owner">Second Owner</SelectItem>
                  <SelectItem value="Third Owner">Third Owner</SelectItem>
                  <SelectItem value="Fourth Owner or More">Fourth Owner or More</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Description</Label>
              <Textarea
                value={carForm.description}
                onChange={(e) => setCarForm({...carForm, description: e.target.value})}
                rows={4}
                required
              />
            </div>
            
            <div>
              <Label>Image URL (Optional)</Label>
              <Input
                value={carForm.images[0] || ''}
                onChange={(e) => setCarForm({...carForm, images: [e.target.value]})}
                placeholder="https://example.com/car-image.jpg"
              />
              <p className="text-xs text-slate-500 mt-1">Leave empty to use a default image</p>
            </div>
            
            <DialogFooter>
              <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800">
                Post Car
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      {/* Edit Car Dialog */}
      <Dialog open={isEditCarOpen} onOpenChange={setIsEditCarOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Car Listing</DialogTitle>
            <DialogDescription>Update your car details</DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleEditCar} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Brand</Label>
                <Input value={carForm.brand} onChange={(e) => setCarForm({...carForm, brand: e.target.value})} required />
              </div>
              <div>
                <Label>Model</Label>
                <Input value={carForm.model} onChange={(e) => setCarForm({...carForm, model: e.target.value})} required />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Year</Label>
                <Input type="number" value={carForm.year} onChange={(e) => setCarForm({...carForm, year: e.target.value})} required />
              </div>
              <div>
                <Label>Price (₹)</Label>
                <Input type="number" value={carForm.price} onChange={(e) => setCarForm({...carForm, price: e.target.value})} required />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Fuel Type</Label>
                <Select value={carForm.fuelType} onValueChange={(value) => setCarForm({...carForm, fuelType: value})} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select fuel type" />
                  </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Petrol">Petrol</SelectItem>
                      <SelectItem value="Diesel">Diesel</SelectItem>
                      <SelectItem value="CNG">CNG</SelectItem>
                      <SelectItem value="Electric">Electric</SelectItem>
                    </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Transmission</Label>
                <Select value={carForm.transmission} onValueChange={(value) => setCarForm({...carForm, transmission: value})} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select transmission" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Manual">Manual</SelectItem>
                    <SelectItem value="Automatic">Automatic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>KM Driven</Label>
                <Input type="number" value={carForm.kmDriven} onChange={(e) => setCarForm({...carForm, kmDriven: e.target.value})} required />
              </div>
              <div>
                <Label>City</Label>
                <Input value={carForm.city} onChange={(e) => setCarForm({...carForm, city: e.target.value})} required />
              </div>
            </div>
            
            <div>
              <Label>Ownership</Label>
              <Select value={carForm.ownership} onValueChange={(value) => setCarForm({...carForm, ownership: value})} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select ownership" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="First Owner">First Owner</SelectItem>
                  <SelectItem value="Second Owner">Second Owner</SelectItem>
                  <SelectItem value="Third Owner">Third Owner</SelectItem>
                  <SelectItem value="Fourth Owner or More">Fourth Owner or More</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Description</Label>
              <Textarea
                value={carForm.description}
                onChange={(e) => setCarForm({...carForm, description: e.target.value})}
                rows={4}
                required
              />
            </div>
            
            <DialogFooter>
              <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800">
                Update Car
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}