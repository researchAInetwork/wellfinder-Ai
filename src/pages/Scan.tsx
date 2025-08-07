import React, { useState, useEffect } from 'react';
import { MapPin, Scan as ScanIcon, Globe, Layers, Navigation, Search, X, ChevronDown, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import Map from '../components/Map';
import LoadingSpinner from '../components/LoadingSpinner';
import { useApi } from '../hooks/useApi';
import { useApp } from '../context/AppContext';
import { ScanResult } from '../types';

const Scan: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [latitude, setLatitude] = useState(-1.2921);
  const [longitude, setLongitude] = useState(36.8219);
  const [overlayMode, setOverlayMode] = useState<'water' | 'depth' | 'satellite'>('water');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [locationName, setLocationName] = useState('Nairobi, Kenya');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Array<{name: string, country: string, lat: number, lng: number}>>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const { scanLocation } = useApi();
  const { addScan } = useApp();

  // Comprehensive African countries with major cities and coordinates
  const countries = [
    'Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi', 'Cameroon', 'Cape Verde',
    'Central African Republic', 'Chad', 'Comoros', 'Democratic Republic of Congo', 'Republic of Congo',
    'Djibouti', 'Egypt', 'Equatorial Guinea', 'Eritrea', 'Eswatini', 'Ethiopia', 'Gabon', 'Gambia',
    'Ghana', 'Guinea', 'Guinea-Bissau', 'Ivory Coast', 'Kenya', 'Lesotho', 'Liberia', 'Libya',
    'Madagascar', 'Malawi', 'Mali', 'Mauritania', 'Mauritius', 'Morocco', 'Mozambique', 'Namibia',
    'Niger', 'Nigeria', 'Rwanda', 'São Tomé and Príncipe', 'Senegal', 'Seychelles', 'Sierra Leone',
    'Somalia', 'South Africa', 'South Sudan', 'Sudan', 'Tanzania', 'Togo', 'Tunisia', 'Uganda', 'Zambia', 'Zimbabwe'
  ];

  // Comprehensive regions mapping for major African countries
  const regions: { [key: string]: string[] } = {
    'Algeria': ['Algiers', 'Oran', 'Constantine', 'Annaba', 'Blida', 'Batna', 'Djelfa', 'Sétif'],
    'Angola': ['Luanda', 'Huambo', 'Lobito', 'Benguela', 'Kuito', 'Lubango', 'Malanje', 'Namibe'],
    'Botswana': ['Gaborone', 'Francistown', 'Molepolole', 'Maun', 'Serowe', 'Selibe Phikwe', 'Kanye', 'Mochudi'],
    'Cameroon': ['Yaoundé', 'Douala', 'Bamenda', 'Bafoussam', 'Garoua', 'Maroua', 'Ngaoundéré', 'Bertoua'],
    'Egypt': ['Cairo', 'Alexandria', 'Giza', 'Shubra El Kheima', 'Port Said', 'Suez', 'Luxor', 'Aswan'],
    'Ethiopia': ['Addis Ababa', 'Dire Dawa', 'Mekelle', 'Gondar', 'Awasa', 'Bahir Dar', 'Jimma', 'Jijiga'],
    'Ghana': ['Accra', 'Kumasi', 'Tamale', 'Cape Coast', 'Sekondi-Takoradi', 'Obuasi', 'Teshie', 'Tema'],
    'Kenya': ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Kehancha', 'Kitale', 'Garissa'],
    'Libya': ['Tripoli', 'Benghazi', 'Misrata', 'Tarhuna', 'Al Bayda', 'Zawiya', 'Zliten', 'Ajdabiya'],
    'Morocco': ['Casablanca', 'Rabat', 'Fez', 'Marrakech', 'Agadir', 'Tangier', 'Meknes', 'Oujda'],
    'Nigeria': ['Lagos', 'Kano', 'Ibadan', 'Abuja', 'Port Harcourt', 'Benin City', 'Maiduguri', 'Zaria'],
    'South Africa': ['Cape Town', 'Johannesburg', 'Durban', 'Pretoria', 'Port Elizabeth', 'Bloemfontein', 'East London', 'Pietermaritzburg'],
    'Tanzania': ['Dar es Salaam', 'Mwanza', 'Arusha', 'Dodoma', 'Mbeya', 'Morogoro', 'Tanga', 'Kahama'],
    'Tunisia': ['Tunis', 'Sfax', 'Sousse', 'Ettadhamen', 'Kairouan', 'Bizerte', 'Gabès', 'Ariana'],
    'Uganda': ['Kampala', 'Gulu', 'Lira', 'Mbarara', 'Jinja', 'Bwizibwera', 'Mbale', 'Mukono'],
    'Zimbabwe': ['Harare', 'Bulawayo', 'Chitungwiza', 'Mutare', 'Epworth', 'Gweru', 'Kwekwe', 'Kadoma']
  };

  // Comprehensive location database with coordinates
  const locationDatabase = [
    // Algeria
    { name: 'Algiers', country: 'Algeria', lat: 36.7538, lng: 3.0588 },
    { name: 'Oran', country: 'Algeria', lat: 35.6969, lng: -0.6331 },
    { name: 'Constantine', country: 'Algeria', lat: 36.3650, lng: 6.6147 },
    
    // Angola
    { name: 'Luanda', country: 'Angola', lat: -8.8390, lng: 13.2894 },
    { name: 'Huambo', country: 'Angola', lat: -12.7756, lng: 15.7396 },
    { name: 'Lobito', country: 'Angola', lat: -12.3848, lng: 13.5350 },
    
    // Botswana
    { name: 'Gaborone', country: 'Botswana', lat: -24.6282, lng: 25.9231 },
    { name: 'Francistown', country: 'Botswana', lat: -21.1700, lng: 27.5117 },
    { name: 'Maun', country: 'Botswana', lat: -19.9835, lng: 23.4164 },
    
    // Cameroon
    { name: 'Yaoundé', country: 'Cameroon', lat: 3.8480, lng: 11.5021 },
    { name: 'Douala', country: 'Cameroon', lat: 4.0483, lng: 9.7043 },
    { name: 'Bamenda', country: 'Cameroon', lat: 5.9597, lng: 10.1494 },
    
    // Egypt
    { name: 'Cairo', country: 'Egypt', lat: 30.0444, lng: 31.2357 },
    { name: 'Alexandria', country: 'Egypt', lat: 31.2001, lng: 29.9187 },
    { name: 'Giza', country: 'Egypt', lat: 30.0131, lng: 31.2089 },
    { name: 'Luxor', country: 'Egypt', lat: 25.6872, lng: 32.6396 },
    { name: 'Aswan', country: 'Egypt', lat: 24.0889, lng: 32.8998 },
    
    // Ethiopia
    { name: 'Addis Ababa', country: 'Ethiopia', lat: 9.1450, lng: 40.4897 },
    { name: 'Dire Dawa', country: 'Ethiopia', lat: 9.5931, lng: 41.8661 },
    { name: 'Mekelle', country: 'Ethiopia', lat: 13.4967, lng: 39.4753 },
    
    // Ghana
    { name: 'Accra', country: 'Ghana', lat: 5.6037, lng: -0.1870 },
    { name: 'Kumasi', country: 'Ghana', lat: 6.6885, lng: -1.6244 },
    { name: 'Tamale', country: 'Ghana', lat: 9.4034, lng: -0.8424 },
    { name: 'Cape Coast', country: 'Ghana', lat: 5.1053, lng: -1.2466 },
    
    // Kenya
    { name: 'Nairobi', country: 'Kenya', lat: -1.2921, lng: 36.8219 },
    { name: 'Mombasa', country: 'Kenya', lat: -4.0435, lng: 39.6682 },
    { name: 'Kisumu', country: 'Kenya', lat: -0.1022, lng: 34.7617 },
    { name: 'Nakuru', country: 'Kenya', lat: -0.3031, lng: 36.0800 },
    { name: 'Eldoret', country: 'Kenya', lat: 0.5143, lng: 35.2698 },
    
    // Libya
    { name: 'Tripoli', country: 'Libya', lat: 32.8872, lng: 13.1913 },
    { name: 'Benghazi', country: 'Libya', lat: 32.1167, lng: 20.0683 },
    { name: 'Misrata', country: 'Libya', lat: 32.3745, lng: 15.0919 },
    
    // Morocco
    { name: 'Casablanca', country: 'Morocco', lat: 33.5731, lng: -7.5898 },
    { name: 'Rabat', country: 'Morocco', lat: 34.0209, lng: -6.8416 },
    { name: 'Fez', country: 'Morocco', lat: 34.0181, lng: -5.0078 },
    { name: 'Marrakech', country: 'Morocco', lat: 31.6295, lng: -7.9811 },
    
    // Nigeria
    { name: 'Lagos', country: 'Nigeria', lat: 6.5244, lng: 3.3792 },
    { name: 'Abuja', country: 'Nigeria', lat: 9.0765, lng: 7.3986 },
    { name: 'Kano', country: 'Nigeria', lat: 12.0022, lng: 8.5920 },
    { name: 'Ibadan', country: 'Nigeria', lat: 7.3775, lng: 3.9470 },
    { name: 'Port Harcourt', country: 'Nigeria', lat: 4.8156, lng: 7.0498 },
    
    // South Africa
    { name: 'Cape Town', country: 'South Africa', lat: -33.9249, lng: 18.4241 },
    { name: 'Johannesburg', country: 'South Africa', lat: -26.2041, lng: 28.0473 },
    { name: 'Durban', country: 'South Africa', lat: -29.8587, lng: 31.0218 },
    { name: 'Pretoria', country: 'South Africa', lat: -25.7479, lng: 28.2293 },
    { name: 'Port Elizabeth', country: 'South Africa', lat: -33.9608, lng: 25.6022 },
    
    // Tanzania
    { name: 'Dar es Salaam', country: 'Tanzania', lat: -6.7924, lng: 39.2083 },
    { name: 'Mwanza', country: 'Tanzania', lat: -2.5164, lng: 32.9175 },
    { name: 'Arusha', country: 'Tanzania', lat: -3.3869, lng: 36.6830 },
    { name: 'Dodoma', country: 'Tanzania', lat: -6.1630, lng: 35.7516 },
    
    // Tunisia
    { name: 'Tunis', country: 'Tunisia', lat: 36.8065, lng: 10.1815 },
    { name: 'Sfax', country: 'Tunisia', lat: 34.7406, lng: 10.7603 },
    { name: 'Sousse', country: 'Tunisia', lat: 35.8256, lng: 10.6411 },
    
    // Uganda
    { name: 'Kampala', country: 'Uganda', lat: 0.3476, lng: 32.5825 },
    { name: 'Gulu', country: 'Uganda', lat: 2.7796, lng: 32.2990 },
    { name: 'Lira', country: 'Uganda', lat: 2.2490, lng: 32.8998 },
    
    // Zimbabwe
    { name: 'Harare', country: 'Zimbabwe', lat: -17.8292, lng: 31.0522 },
    { name: 'Bulawayo', country: 'Zimbabwe', lat: -20.1594, lng: 28.5906 },
    { name: 'Mutare', country: 'Zimbabwe', lat: -18.9707, lng: 32.6518 }
  ];

  // Enhanced coordinate to location mapping
  const coordinateToLocation = (lat: number, lng: number) => {
    // Find closest location in database
    let closestLocation = null;
    let minDistance = Infinity;

    locationDatabase.forEach(location => {
      const distance = Math.sqrt(
        Math.pow(lat - location.lat, 2) + Math.pow(lng - location.lng, 2)
      );
      if (distance < minDistance && distance < 0.5) { // Within ~55km radius
        minDistance = distance;
        closestLocation = location;
      }
    });

    if (closestLocation) {
      return `${closestLocation.name}, ${closestLocation.country}`;
    }

    // Fallback to country detection
    const country = getCountryFromCoordinates(lat, lng);
    return country ? `${lat.toFixed(4)}, ${lng.toFixed(4)} (${country})` : `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  };

  // Enhanced country detection from coordinates
  const getCountryFromCoordinates = (lat: number, lng: number) => {
    // North Africa
    if (lat >= 20 && lat <= 37 && lng >= -17 && lng <= 35) {
      if (lng >= -17 && lng <= -1) return 'Morocco';
      if (lng >= -9 && lng <= 12 && lat >= 32) return 'Algeria';
      if (lng >= 9 && lng <= 25 && lat >= 20) return 'Libya';
      if (lng >= 7 && lng <= 12 && lat >= 30) return 'Tunisia';
      if (lng >= 25 && lng <= 35 && lat >= 22) return 'Egypt';
    }
    
    // West Africa
    if (lat >= 4 && lat <= 21 && lng >= -17 && lng <= 16) {
      if (lng >= 2.5 && lng <= 15 && lat >= 4 && lat <= 14) return 'Nigeria';
      if (lng >= -3.5 && lng <= 1.5 && lat >= 4.5 && lat <= 11.5) return 'Ghana';
      if (lng >= -17 && lng <= -11 && lat >= 12 && lat <= 17) return 'Senegal';
      if (lng >= -13 && lng <= -7 && lat >= 7 && lat <= 13) return 'Mali';
      if (lng >= -5 && lng <= 3 && lat >= 5 && lat <= 11) return 'Ivory Coast';
      if (lng >= 8 && lng <= 16 && lat >= 2 && lat <= 13) return 'Cameroon';
    }
    
    // East Africa
    if (lat >= -12 && lat <= 18 && lng >= 22 && lng <= 51) {
      if (lng >= 33.5 && lng <= 42 && lat >= -4.5 && lat <= 5.5) return 'Kenya';
      if (lng >= 29 && lng <= 41 && lat >= -12 && lat <= 5) return 'Tanzania';
      if (lng >= 29 && lng <= 35 && lat >= -3 && lat <= 5) return 'Uganda';
      if (lng >= 33 && lng <= 48 && lat >= 3 && lat <= 18) return 'Ethiopia';
      if (lng >= 22 && lng <= 39 && lat >= 8 && lat <= 22) return 'Sudan';
    }
    
    // Southern Africa
    if (lat >= -35 && lat <= -15 && lng >= 11 && lng <= 33) {
      if (lng >= 16 && lng <= 33 && lat >= -35 && lat <= -22) return 'South Africa';
      if (lng >= 20 && lng <= 30 && lat >= -23 && lat <= -17) return 'Botswana';
      if (lng >= 25 && lng <= 33 && lat >= -26 && lat <= -15) return 'Zimbabwe';
      if (lng >= 11 && lng <= 24 && lat >= -28 && lat <= -17) return 'Namibia';
    }
    
    // Central Africa
    if (lat >= -13 && lat <= 8 && lng >= 11 && lng <= 31) {
      if (lng >= 11 && lng <= 19 && lat >= -6 && lat <= 3) return 'Angola';
      if (lng >= 12 && lng <= 31 && lat >= -13 && lat <= 5) return 'Democratic Republic of Congo';
    }

    return '';
  };

  // Get region from coordinates and country
  const getRegionFromCoordinates = (lat: number, lng: number, country: string) => {
    const location = locationDatabase.find(loc => 
      loc.country === country && 
      Math.abs(lat - loc.lat) < 0.5 && 
      Math.abs(lng - loc.lng) < 0.5
    );
    return location ? location.name : '';
  };

  // Handle country selection and update map view
  const handleCountryChange = (country: string) => {
    setSelectedCountry(country);
    setSelectedRegion('');
    
    // Find a representative location for the country
    const countryLocation = locationDatabase.find(loc => loc.country === country);
    if (countryLocation) {
      setLatitude(countryLocation.lat);
      setLongitude(countryLocation.lng);
    }
  };

  // Handle region selection and update coordinates
  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    
    // Find the specific location
    const location = locationDatabase.find(loc => 
      loc.name === region && loc.country === selectedCountry
    );
    if (location) {
      setLatitude(location.lat);
      setLongitude(location.lng);
    }
  };

  // Enhanced search functionality with professional autocomplete
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    if (query.length < 2) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    setIsSearching(true);
    
    // Simulate API delay for professional feel
    setTimeout(() => {
      // Smart search with multiple criteria
      const results = locationDatabase.filter(location => {
        const searchTerm = query.toLowerCase();
        return (
          location.name.toLowerCase().includes(searchTerm) ||
          location.country.toLowerCase().includes(searchTerm) ||
          `${location.name}, ${location.country}`.toLowerCase().includes(searchTerm)
        );
      })
      .sort((a, b) => {
        // Prioritize exact matches
        const aExact = a.name.toLowerCase().startsWith(query.toLowerCase()) ? 0 : 1;
        const bExact = b.name.toLowerCase().startsWith(query.toLowerCase()) ? 0 : 1;
        return aExact - bExact;
      })
      .slice(0, 8);

      setSearchResults(results);
      setShowSearchResults(results.length > 0);
      setIsSearching(false);
    }, 300);
  };

  // Professional search execution with enhanced synchronization
  const executeSearch = () => {
    if (searchQuery.length < 2) {
      toast.error('Please enter at least 2 characters to search');
      return;
    }

    setIsSearching(true);
    
    // Enhanced search with better matching
    setTimeout(() => {
      const results = locationDatabase.filter(location => {
        const searchTerm = searchQuery.toLowerCase();
        return (
          location.name.toLowerCase().includes(searchTerm) ||
          location.country.toLowerCase().includes(searchTerm) ||
          `${location.name}, ${location.country}`.toLowerCase().includes(searchTerm)
        );
      })
      .sort((a, b) => {
        // Prioritize exact matches first, then partial matches
        const aExact = a.name.toLowerCase() === searchQuery.toLowerCase() ? 0 : 
                      a.name.toLowerCase().startsWith(searchQuery.toLowerCase()) ? 1 : 2;
        const bExact = b.name.toLowerCase() === searchQuery.toLowerCase() ? 0 : 
                      b.name.toLowerCase().startsWith(searchQuery.toLowerCase()) ? 1 : 2;
        return aExact - bExact;
      });

      if (results.length > 0) {
        // Auto-select the best match
        const bestMatch = results[0];
        selectSearchResult(bestMatch);
        setSearchResults(results.slice(0, 8));
        setShowSearchResults(true);
        toast.success(`Found ${results.length} location${results.length > 1 ? 's' : ''} matching "${searchQuery}"`);
      } else {
        toast.error(`No locations found matching "${searchQuery}"`);
        setSearchResults([]);
        setShowSearchResults(false);
      }
      
      setIsSearching(false);
    }, 500);
  };

  // Professional search result selection with full synchronization
  const selectSearchResult = (location: { name: string, country: string, lat: number, lng: number }) => {
    // Update all components synchronously with smooth animations
    setLatitude(location.lat);
    setLongitude(location.lng);
    setSelectedCountry(location.country);
    setSelectedRegion(location.name);
    setSearchQuery(`${location.name}, ${location.country}`);
    setShowSearchResults(false);
    
    // Show success feedback with professional styling
    toast.success(`📍 Location set to ${location.name}, ${location.country}`, {
      duration: 3000,
      style: {
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        color: 'white',
        fontWeight: '500',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)',
      },
    });
  };

  // Clear search with professional animation
  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setShowSearchResults(false);
    setIsSearching(false);
  };

  // Update location name and sync country/region when coordinates change
  useEffect(() => {
    const newLocationName = coordinateToLocation(latitude, longitude);
    setLocationName(newLocationName);
    
    const newCountry = getCountryFromCoordinates(latitude, longitude);
    const newRegion = getRegionFromCoordinates(latitude, longitude, newCountry);
    
    if (newCountry && newCountry !== selectedCountry) {
      setSelectedCountry(newCountry);
    }
    if (newRegion && newRegion !== selectedRegion) {
      setSelectedRegion(newRegion);
    }
  }, [latitude, longitude]);

  const handleLocationSelect = (lat: number, lng: number) => {
    setLatitude(Number(lat.toFixed(6)));
    setLongitude(Number(lng.toFixed(6)));
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(Number(position.coords.latitude.toFixed(6)));
          setLongitude(Number(position.coords.longitude.toFixed(6)));
          toast.success('🌍 Location updated successfully!', {
            style: {
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              color: 'white',
              fontWeight: '500',
              borderRadius: '12px',
              boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)',
            },
          });
        },
        (error) => {
          toast.error('Unable to get current location');
        }
      );
    } else {
      toast.error('Geolocation is not supported');
    }
  };

  const handleScan = async () => {
    if (!latitude || !longitude) {
      toast.error('Please provide valid coordinates');
      return;
    }

    setIsScanning(true);
    try {
      const result = await scanLocation(latitude, longitude, selectedCountry);
      result.location = locationName;
      setScanResult(result);
      addScan(result);
      
      if (result.status === 'success') {
        toast.success('🎉 Scan completed successfully!', {
          style: {
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: 'white',
            fontWeight: '500',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)',
          },
        });
      } else {
        toast.error('Scan failed. Please try again.');
      }
    } catch (error) {
      toast.error('Scan failed. Please try again.');
    } finally {
      setIsScanning(false);
    }
  };

  const shareResults = () => {
    if (scanResult) {
      const shareText = `🌊 WellFinder AI Scan Results:\n📍 Location: ${scanResult.location}\n🗺️ Coordinates: ${scanResult.lat.toFixed(6)}, ${scanResult.lng.toFixed(6)}\n💧 Water Probability: ${scanResult.probability}\n⛏️ Drilling Depth: ${scanResult.depth}\n🎯 Confidence: ${scanResult.confidence}\n📊 Accuracy: ${scanResult.accuracy || 'High'}\n🏔️ Geological Formation: ${scanResult.geologicalReport?.formation || 'Sedimentary Rock'}\n💎 Rock Type: ${scanResult.geologicalReport?.rockType || 'Sandstone'}`;
      
      if (navigator.share) {
        navigator.share({
          title: 'WellFinder AI Scan Results',
          text: shareText,
          url: window.location.href
        });
      } else {
        navigator.clipboard.writeText(shareText);
        toast.success('📋 Results copied to clipboard!', {
          style: {
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            color: 'white',
            fontWeight: '500',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(139, 92, 246, 0.3)',
          },
        });
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          AI Groundwater Scanner
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Select a location and let our AI analyze groundwater potential
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Panel - Controls */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-8 border border-slate-200/50 dark:border-slate-700/50 shadow-2xl shadow-blue-500/10 dark:shadow-blue-400/5 space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <MapPin className="w-6 h-6 text-blue-500 dark:text-blue-400" />
            <span>Location Settings</span>
          </h2>

          {/* Country & Region Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Country
              </label>
              <div className="relative">
                <select
                  value={selectedCountry}
                  onChange={(e) => handleCountryChange(e.target.value)}
                  className="w-full px-4 py-3 bg-white/90 dark:bg-slate-900/90 border border-slate-300/50 dark:border-slate-600/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 dark:text-white appearance-none cursor-pointer hover:shadow-lg hover:shadow-blue-500/10 dark:hover:shadow-blue-400/5"
                >
                  <option value="">Select Country</option>
                  {countries.map((country) => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Region
              </label>
              <div className="relative">
                <select
                  value={selectedRegion}
                  onChange={(e) => handleRegionChange(e.target.value)}
                  disabled={!selectedCountry}
                  className="w-full px-4 py-3 bg-white/90 dark:bg-slate-900/90 border border-slate-300/50 dark:border-slate-600/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 transition-all duration-200 text-slate-900 dark:text-white appearance-none cursor-pointer hover:shadow-lg hover:shadow-blue-500/10 dark:hover:shadow-blue-400/5 disabled:cursor-not-allowed"
                >
                  <option value="">Select Region</option>
                  {selectedCountry && regions[selectedCountry]?.map((region) => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Coordinates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Latitude
              </label>
              <input
                type="number"
                step="0.000001"
                value={latitude}
                onChange={(e) => setLatitude(Number(e.target.value))}
                className="w-full px-4 py-3 bg-white/90 dark:bg-slate-900/90 border border-slate-300/50 dark:border-slate-600/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 dark:text-white hover:shadow-lg hover:shadow-blue-500/10 dark:hover:shadow-blue-400/5"
                placeholder="e.g., -1.2921"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Longitude
              </label>
              <input
                type="number"
                step="0.000001"
                value={longitude}
                onChange={(e) => setLongitude(Number(e.target.value))}
                className="w-full px-4 py-3 bg-white/90 dark:bg-slate-900/90 border border-slate-300/50 dark:border-slate-600/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 dark:text-white hover:shadow-lg hover:shadow-blue-500/10 dark:hover:shadow-blue-400/5"
                placeholder="e.g., 36.8219"
              />
            </div>
          </div>

          {/* Professional 3D Location Summary Card */}
          <div className="bg-gradient-to-br from-blue-50/80 to-indigo-50/80 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200/50 dark:border-blue-800/50 backdrop-blur-sm shadow-lg shadow-blue-500/10 dark:shadow-blue-400/5 transform hover:scale-102 transition-all duration-300">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30 transform hover:rotate-12 transition-transform duration-300">
                <Navigation className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">📍 Scan Location Summary</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Location Name:</span>
                <span className="font-medium text-slate-900 dark:text-white">{locationName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Coordinates:</span>
                <span className="font-mono text-sm font-medium text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                  {latitude.toFixed(6)}, {longitude.toFixed(6)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Country:</span>
                <span className="font-medium text-slate-900 dark:text-white">{selectedCountry || 'Auto-detected'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Region:</span>
                <span className="font-medium text-slate-900 dark:text-white">{selectedRegion || 'Auto-detected'}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={getCurrentLocation}
              className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-slate-100/80 dark:bg-slate-700/80 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-200/80 dark:hover:bg-slate-600/80 transition-all duration-200 backdrop-blur-sm border border-slate-200/50 dark:border-slate-600/50 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Globe className="w-5 h-5" />
              <span>Use Current GPS</span>
            </button>

            <button
              onClick={handleScan}
              disabled={isScanning || !latitude || !longitude}
              className="flex-1 flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-xl hover:from-blue-600 hover:to-teal-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transform hover:scale-105"
            >
              {isScanning ? (
                <>
                  <LoadingSpinner size="sm" className="text-white" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <ScanIcon className="w-5 h-5" />
                  <span>Start AI Scan</span>
                </>
              )}
            </button>
          </div>

          {/* Enhanced Scan Results with Geological Report */}
          {scanResult && (
            <div className="bg-gradient-to-br from-green-50/80 to-emerald-50/80 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200/50 dark:border-green-800/50 backdrop-blur-sm shadow-lg shadow-green-500/10 dark:shadow-green-400/5 transform hover:scale-102 transition-all duration-300">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <Zap className="w-3 h-3 text-white" />
                </div>
                <span>🎯 Scan Results</span>
              </h3>
              
              <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Location</p>
                  <p className="font-medium text-slate-900 dark:text-white">{scanResult.location}</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Status</p>
                  <p className={`font-medium ${
                    scanResult.status === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {scanResult.status === 'success' ? '💧 Water Found' : '❌ No Water Detected'}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Coordinates</p>
                  <p className="font-mono text-xs font-medium text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                    {scanResult.lat.toFixed(6)}, {scanResult.lng.toFixed(6)}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Probability</p>
                  <p className="font-medium text-slate-900 dark:text-white">{scanResult.probability}</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Drilling Depth</p>
                  <p className="font-medium text-slate-900 dark:text-white">{scanResult.depth}</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Confidence</p>
                  <p className="font-medium text-slate-900 dark:text-white">{scanResult.confidence}</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Accuracy Level</p>
                  <p className="font-medium text-slate-900 dark:text-white">{scanResult.accuracy || 'High'}</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Scan Time</p>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {new Date(scanResult.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>

              {/* Professional Geological Report */}
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 mb-4 border border-green-200/30 dark:border-green-800/30">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center space-x-2">
                  <div className="w-5 h-5 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">🏔️</span>
                  </div>
                  <span>Geological Report</span>
                </h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Formation Type</p>
                    <p className="font-medium text-slate-900 dark:text-white">{scanResult.geologicalReport?.formation || 'Sedimentary Rock'}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Rock Type</p>
                    <p className="font-medium text-slate-900 dark:text-white">{scanResult.geologicalReport?.rockType || 'Sandstone'}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Porosity</p>
                    <p className="font-medium text-slate-900 dark:text-white">{scanResult.geologicalReport?.porosity || '18-25%'}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Permeability</p>
                    <p className="font-medium text-slate-900 dark:text-white">{scanResult.geologicalReport?.permeability || 'Moderate'}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-slate-500 dark:text-slate-400">Aquifer Type</p>
                    <p className="font-medium text-slate-900 dark:text-white">{scanResult.geologicalReport?.aquiferType || 'Unconfined Aquifer'}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={shareResults}
                className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-purple-500/30 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>📤 Share Results</span>
              </button>
            </div>
          )}
        </div>

        {/* Right Panel - Map */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-8 border border-slate-200/50 dark:border-slate-700/50 shadow-2xl shadow-blue-500/10 dark:shadow-blue-400/5 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Layers className="w-6 h-6 text-teal-500 dark:text-teal-400" />
              <span>Interactive Map</span>
            </h2>

            {/* Professional 3D Overlay Toggle */}
            <div className="flex bg-slate-100/80 dark:bg-slate-700/80 backdrop-blur-sm rounded-xl p-1 border border-slate-200/50 dark:border-slate-600/50 shadow-lg">
              {['water', 'depth', 'satellite'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setOverlayMode(mode as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform ${
                    overlayMode === mode
                      ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-lg shadow-blue-500/20 scale-105 border border-blue-200/50 dark:border-blue-700/50'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-600/50 hover:scale-102'
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Professional 3D Search Box with Enhanced Features */}
          <div className="relative">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors duration-200" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => searchQuery.length >= 2 && setShowSearchResults(true)}
                onKeyPress={(e) => e.key === 'Enter' && executeSearch()}
                placeholder="Search for cities, regions, or countries..."
                className="w-full pl-12 pr-32 py-4 bg-white/90 dark:bg-slate-900/90 border border-slate-300/50 dark:border-slate-600/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-400/5"
              />
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="w-6 h-6 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors duration-200 hover:scale-110 transform"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={executeSearch}
                  disabled={isSearching || searchQuery.length < 2}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg hover:from-blue-600 hover:to-teal-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transform hover:scale-105 flex items-center space-x-1"
                >
                  {isSearching ? (
                    <LoadingSpinner size="sm" className="text-white" />
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      <span className="text-sm font-medium">Search</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Professional 3D Search Results Dropdown */}
            {showSearchResults && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-xl shadow-2xl shadow-slate-200/50 dark:shadow-slate-900/50 z-50 max-h-80 overflow-y-auto">
                {searchResults.map((result, index) => (
                  <button
                    key={index}
                    onClick={() => selectSearchResult(result)}
                    className="w-full px-6 py-4 text-left hover:bg-slate-50/80 dark:hover:bg-slate-700/80 transition-all duration-200 border-b border-slate-100/50 dark:border-slate-600/50 last:border-b-0 group hover:scale-102 transform"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                          {result.name}
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                          {result.country} • {result.lat.toFixed(4)}, {result.lng.toFixed(4)}
                        </div>
                      </div>
                      <MapPin className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-200" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Map
            center={[latitude, longitude]}
            zoom={8}
            onLocationSelect={handleLocationSelect}
            markers={scanResult ? [{
              lat: scanResult.lat,
              lng: scanResult.lng,
              popup: `${scanResult.location} - ${scanResult.probability} probability`,
              probability: scanResult.probability
            }] : [{
              lat: latitude,
              lng: longitude,
              popup: `Selected Location: ${locationName}`,
              probability: undefined
            }]}
            overlayMode={overlayMode}
            className="h-96 w-full rounded-xl shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50"
          />

          {/* Professional 3D Selected Location Card */}
          <div className="bg-gradient-to-br from-slate-50/80 to-blue-50/80 dark:from-slate-900/80 dark:to-slate-800/80 rounded-xl p-6 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-sm shadow-lg shadow-slate-200/30 dark:shadow-slate-900/30 transform hover:scale-102 transition-all duration-300">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full shadow-lg shadow-blue-500/30 animate-pulse"></div>
              <h4 className="font-semibold text-slate-900 dark:text-white">📍 Selected Location</h4>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-white">Location:</strong> {locationName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500 font-mono bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md inline-block">
                <strong className="text-slate-900 dark:text-white">Coordinates:</strong> {latitude.toFixed(6)}, {longitude.toFixed(6)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                Click on the map to select a new location for scanning
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scan;