import React, { useState } from 'react'
import MenuDropdown from './MenuDropdown';
import airbnb_Logo from "../images/airbnb_Logo.png"
import search_Logo_new from "../images/search_Logo_new.png"
import menu_Logo from "../images/menu_Logo.png"
import homes_Logo from "../images/homes_Logo.png"
import experience_Logo from "../images/experience_Logo.png"
import service_Logo from "../images/service_Logo.png"
import browser_Logo_latest from "../images/browser_Logo_latest.png"
import becomehost_Logo from "../images/becomehost_Logo.png"
import helpcenter_Logo from "../images/helpcenter_Logo.png"
import { allListings } from '../data/mockListings';

type SearchStep = 'where' | 'when' | 'who' | null;

interface SearchState {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  adults: number;
  children: number;
  infants: number;
  pets: number;
}

const Navbar = () => {
  const [activeStep, setActiveStep] = useState<SearchStep>(null);
  const [searchState, setSearchState] = useState<SearchState>({
    location: '',
    checkIn: null,
    checkOut: null,
    adults: 0,
    children: 0,
    infants: 0,
    pets: 0
  });

  // Get unique locations from mock data
  const locations = Array.from(new Set(allListings.map(listing => listing.city)));
  const filteredLocations = locations.filter(loc => 
    loc.toLowerCase().includes(searchState.location.toLowerCase())
  );

  const handleLocationSelect = (location: string) => {
    setSearchState({ ...searchState, location });
    setActiveStep('when');
  };

  const handleSearch = () => {
    console.log('Searching with:', searchState);
    setActiveStep(null);
    // Here you would filter your listings based on searchState
  };

  const totalGuests = searchState.adults + searchState.children;

  return (
    <div className='flex flex-col sticky top-0 z-50 bg-white'>

      {/* Top section: Logo + Navigation tabs + Menu */}
      <div className='relative flex items-center justify-between p-4 border-gray-200'>

        {/* Airbnb Logo */}
        <img src={airbnb_Logo} className='w-24 h-8 ml-4'/>

        {/* Navigation tabs - Centered */}
        <div className='absolute left-1/2 -translate-x-1/2 flex items-center gap-8'>

          {/* Homes */}
          <div className='flex items-center gap-2 border-b-2 border-black pb-3'>
            <img src={homes_Logo} className='w-14 h-12 cursor-pointer transition-transform hover:scale-110' />
            <span className='text-sm font-semibold text-gray-800'>Homes</span>
          </div>

          {/* Experience */}
          <div className='flex items-center gap-2 pb-3 relative'>
            <img src={experience_Logo} className='w-20 h-15 cursor-pointer transition-transform hover:scale-110' />
            <span className='text-sm font-semibold text-gray-600'>Experiences</span>
          </div>

          {/* Services */}
          <div className='flex items-center gap-2 pb-3 relative'>
            <img src={service_Logo} className='w-20 h-15 cursor-pointer transition-transform hover:scale-110' />
            <span className='text-sm font-semibold text-gray-600'>Services</span>
          </div>
        </div>

        
        {/* Becomes a host + Browser + Menu buttons */}
        <div className='flex items-center gap-3'>
             {/* Becomes a host button */}
             <div className='flex items-center rounded-full p-3 hover:shadow-md cursor-pointer'>
                  <span className='text-sm font-semibold text-gray-800'>Become a host</span>
             </div>

             {/* Browser button */}
             <div className='flex items-center rounded-full p-3 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-shadow'>
                  <img src={browser_Logo_latest} className='w-5 h-5'/>
             </div>

             {/* Menu button */}
             <MenuDropdown menuLogo={menu_Logo} becomehostLogo={becomehost_Logo} helpcenterLogo={helpcenter_Logo}/>
        </div>
    </div>
         
      {/* Search bar section - Made smaller */}
      <div className='relative flex items-center justify-center py-4 border-b border-gray-200'>
        <div className='flex items-center rounded-full border border-gray-300 shadow-lg px-1'>

          {/* Where section */}
          <button
            onClick={() => setActiveStep('where')}
            className={`flex flex-col py-2 px-4 border-r border-gray-300 rounded-full hover:bg-gray-300 text-left ${
              activeStep === 'where' ? 'bg-white shadow-lg' : ''
            }`}
          >
            <span className='text-xs font-semibold text-gray-800'>Where</span>
            <span className="text-gray-700 text-xs w-60 truncate">
              {searchState.location || 'Search destinations'}
            </span>
          </button>

          {/* When section */}
          <button
            onClick={() => setActiveStep('when')}
            className={`flex flex-col py-2 px-4 border-r border-gray-300 rounded-full hover:bg-gray-300 text-left ${
              activeStep === 'when' ? 'bg-white shadow-lg' : ''
            }`}
          >
            <span className='text-xs font-semibold text-gray-800'>When</span>
            <span className="text-gray-700 text-xs w-56 truncate">
              {searchState.checkIn && searchState.checkOut 
                ? `${searchState.checkIn.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${searchState.checkOut.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                : 'Add dates'}
            </span>
          </button>

          {/* Who section */}
          <button
            onClick={() => setActiveStep('who')}
            className={`flex flex-col py-2 pl-4 pr-2 rounded-full hover:bg-gray-300 text-left ${
              activeStep === 'who' ? 'bg-white shadow-lg' : ''
            }`}
          >
            <span className='text-xs font-semibold text-gray-800'>Who</span>
            <span className="text-gray-700 text-xs w-56 truncate">
              {totalGuests > 0 ? `${totalGuests} guest${totalGuests > 1 ? 's' : ''}` : 'Add guests'}
            </span>
          </button>

          {/* Search button */}
          <button 
            onClick={handleSearch}
            className='text-white rounded-full p-2 m-1 hover:bg-red-500'
          >
            <img src={search_Logo_new} className='w-8 h-8' />
          </button>
        </div>

        {/* Dropdown Panels */}
        {activeStep && (
          <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-[900px] bg-white rounded-3xl shadow-2xl p-8 border">
            
            {/* Close Button */}
            <button
              onClick={() => setActiveStep(null)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* WHERE Panel */}
            {activeStep === 'where' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Where to?</h3>
                <input
                  type="text"
                  value={searchState.location}
                  onChange={(e) => setSearchState({ ...searchState, location: e.target.value })}
                  placeholder="Search destinations"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-pink-600"
                  autoFocus
                />
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {filteredLocations.map((location) => (
                    <button
                      key={location}
                      onClick={() => handleLocationSelect(location)}
                      className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg text-left"
                    >
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold">{location}</div>
                        <div className="text-sm text-gray-600">Malaysia</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* WHEN Panel */}
            {activeStep === 'when' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">When's your trip?</h3>
                
                {/* Simplified Date Selection */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Check-in</label>
                    <input
                      type="date"
                      onChange={(e) => setSearchState({ 
                        ...searchState, 
                        checkIn: e.target.value ? new Date(e.target.value) : null 
                      })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Check-out</label>
                    <input
                      type="date"
                      onChange={(e) => setSearchState({ 
                        ...searchState, 
                        checkOut: e.target.value ? new Date(e.target.value) : null 
                      })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600"
                    />
                  </div>
                  
                  {/* Quick Selection Buttons */}
                  <div className="flex gap-2 flex-wrap pt-4">
                    <button className="px-4 py-2 border border-gray-300 rounded-full hover:border-black text-sm">
                      Exact dates
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-full hover:border-black text-sm">
                      ± 1 day
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-full hover:border-black text-sm">
                      ± 2 days
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-full hover:border-black text-sm">
                      ± 3 days
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-full hover:border-black text-sm">
                      ± 7 days
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-full hover:border-black text-sm">
                      ± 14 days
                    </button>
                  </div>

                  <button
                    onClick={() => setActiveStep('who')}
                    className="w-full mt-4 bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {/* WHO Panel */}
            {activeStep === 'who' && (
              <div>
                <h3 className="text-xl font-semibold mb-6">Who's coming?</h3>
                
                <div className="space-y-6">
                  {/* Adults */}
                  <div className="flex items-center justify-between py-4 border-b">
                    <div>
                      <div className="font-semibold">Adults</div>
                      <div className="text-sm text-gray-600">Ages 13 or above</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSearchState({ 
                          ...searchState, 
                          adults: Math.max(0, searchState.adults - 1) 
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:border-black disabled:opacity-30"
                        disabled={searchState.adults === 0}
                      >
                        −
                      </button>
                      <span className="w-8 text-center">{searchState.adults}</span>
                      <button
                        onClick={() => setSearchState({ 
                          ...searchState, 
                          adults: searchState.adults + 1 
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:border-black"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between py-4 border-b">
                    <div>
                      <div className="font-semibold">Children</div>
                      <div className="text-sm text-gray-600">Ages 2–12</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSearchState({ 
                          ...searchState, 
                          children: Math.max(0, searchState.children - 1) 
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:border-black disabled:opacity-30"
                        disabled={searchState.children === 0}
                      >
                        −
                      </button>
                      <span className="w-8 text-center">{searchState.children}</span>
                      <button
                        onClick={() => setSearchState({ 
                          ...searchState, 
                          children: searchState.children + 1 
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:border-black"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Infants */}
                  <div className="flex items-center justify-between py-4 border-b">
                    <div>
                      <div className="font-semibold">Infants</div>
                      <div className="text-sm text-gray-600">Under 2</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSearchState({ 
                          ...searchState, 
                          infants: Math.max(0, searchState.infants - 1) 
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:border-black disabled:opacity-30"
                        disabled={searchState.infants === 0}
                      >
                        −
                      </button>
                      <span className="w-8 text-center">{searchState.infants}</span>
                      <button
                        onClick={() => setSearchState({ 
                          ...searchState, 
                          infants: searchState.infants + 1 
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:border-black"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Pets */}
                  <div className="flex items-center justify-between py-4">
                    <div>
                      <div className="font-semibold">Pets</div>
                      <div className="text-sm text-gray-600 underline cursor-pointer">
                        Bringing a service animal?
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSearchState({ 
                          ...searchState, 
                          pets: Math.max(0, searchState.pets - 1) 
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:border-black disabled:opacity-30"
                        disabled={searchState.pets === 0}
                      >
                        −
                      </button>
                      <span className="w-8 text-center">{searchState.pets}</span>
                      <button
                        onClick={() => setSearchState({ 
                          ...searchState, 
                          pets: searchState.pets + 1 
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:border-black"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Overlay */}
      {activeStep && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setActiveStep(null)}
        />
      )}

    </div>
  )
}

export default Navbar