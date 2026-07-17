import { useState } from 'react';

type ViewState = 'onboarding' | 'dashboard' | 'proposal' | 'success';

interface Event {
  id: string;
  type: string;
  name: string;
  date: string;
  location: string;
  distance: string;
  image: string;
}

const mockEvents: Event[] = [
  {
    id: '1',
    type: 'Marathon',
    name: 'Jakarta Marathon',
    date: 'Oct 27, 2026',
    location: 'West Java, Indonesia',
    distance: '42.2k',
    image: '🏃‍♂️',
  },
  {
    id: '2',
    type: 'Trail Run',
    name: 'Gede Pangrango Ultra',
    date: 'Nov 15, 2026',
    location: 'West Java, Indonesia',
    distance: '50k',
    image: '⛰️',
  },
  {
    id: '3',
    type: 'HYROX',
    name: 'HYROX Jakarta',
    date: 'Dec 05, 2026',
    location: 'Jakarta, Indonesia',
    distance: 'Pro',
    image: '🏋️‍♂️',
  },
];

export default function EventPlannerStub() {
  const [view, setView] = useState<ViewState>('onboarding');
  const [isFirstTimeUser, setIsFirstTimeUser] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [activeTab, setActiveTab] = useState('All');

  // Handle the toggle for first-time user
  const handleToggle = (checked: boolean) => {
    setIsFirstTimeUser(checked);
    if (checked) {
      setView('onboarding');
    } else {
      setView('dashboard');
    }
  };

  const handleEventSelect = (event: Event) => {
    setSelectedEvent(event);
    setView('proposal');
  };

  const handleApprovePlan = () => {
    setView('success');
  };

  const handleCancelPlan = () => {
    setView('dashboard');
    setSelectedEvent(null);
  };

  const filteredEvents = activeTab === 'All' ? mockEvents : mockEvents.filter(e => e.type === activeTab);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-gray-900 font-sans p-6">
      {/* Header & Toggle */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#0B1B3D]">
          AiTrainingPlan <span className="text-blue-600">Stub</span>
        </h1>
        <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200">
          <label htmlFor="simulate-toggle" className="text-sm font-medium text-gray-700 cursor-pointer">
            Simulate First-Time User Onboarding
          </label>
          <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
            <input
              type="checkbox"
              name="toggle"
              id="simulate-toggle"
              checked={isFirstTimeUser}
              onChange={(e) => handleToggle(e.target.checked)}
              className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer focus:outline-none focus:ring-0"
              style={{
                right: isFirstTimeUser ? '0' : '1.25rem',
                borderColor: isFirstTimeUser ? '#FF6B4A' : '#D1D5DB',
                transition: 'right 0.2s, border-color 0.2s'
              }}
            />
            <label
              htmlFor="simulate-toggle"
              className={`toggle-label block overflow-hidden h-5 rounded-full bg-gray-300 cursor-pointer ${isFirstTimeUser ? 'bg-[#FF6B4A]' : ''}`}
            ></label>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Onboarding View */}
        {view === 'onboarding' && (
          <div className="bg-white rounded-2xl shadow-md p-8 md:p-12 text-center border border-gray-100 transform transition-all duration-500 hover:shadow-lg">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
              👋
            </div>
            <h2 className="text-3xl font-extrabold text-[#0B1B3D] mb-4">Welcome to ATP!</h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              We detected your current baseline. Would you like to set a custom race goal now, or should our AI analyze your data and suggest a realistic local race for you?
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-6 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-[#FF6B4A] hover:text-[#FF6B4A] transition-colors">
                Set Custom Goal
              </button>
              <button 
                onClick={() => {
                  setIsFirstTimeUser(false);
                  setView('dashboard');
                }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF6B4A] to-[#ff8c73] text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all"
              >
                Let AI Suggest Events
              </button>
            </div>
          </div>
        )}

        {/* Dashboard View */}
        {(view === 'dashboard' || view === 'proposal' || view === 'success') && (
          <div className={`transition-opacity duration-500 ${view !== 'dashboard' ? 'opacity-40 pointer-events-none blur-sm' : 'opacity-100'}`}>
            <div className="mb-6 flex flex-col md:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex space-x-2 mb-4 md:mb-0">
                {['All', 'Marathon', 'Trail Run', 'HYROX'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                      activeTab === tab 
                        ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex items-center text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                <svg className="w-4 h-4 mr-2 text-[#FF6B4A]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Showing events near <span className="font-semibold text-gray-700 ml-1">West Java, Indonesia</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredEvents.map(event => (
                <div 
                  key={event.id}
                  onClick={() => handleEventSelect(event)}
                  className="bg-white rounded-xl shadow-sm hover:shadow-xl border border-gray-100 p-5 cursor-pointer transition-all transform hover:-translate-y-1 group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="inline-block px-2.5 py-1 bg-gray-100 text-xs font-semibold text-gray-600 rounded-md">
                      {event.type}
                    </span>
                    <span className="text-2xl group-hover:scale-125 transition-transform">{event.image}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1B3D] mb-1">{event.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">{event.date}</p>
                  
                  <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-sm">
                    <span className="text-gray-600">{event.distance}</span>
                    <span className="text-blue-600 font-medium group-hover:underline">Select Event →</span>
                  </div>
                </div>
              ))}
            </div>
            
            {filteredEvents.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100 text-gray-500">
                No events found for this category.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Plan Proposal Modal */}
      {view === 'proposal' && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-[#0B1B3D] bg-opacity-40" onClick={handleCancelPlan}></div>
          
          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-fade-in-up">
            <div className="bg-gradient-to-r from-[#0B1B3D] to-[#1a2f5c] p-6 text-white">
              <h3 className="text-xl font-bold mb-1">Plan Transformation Proposal</h3>
              <p className="text-blue-200 text-sm opacity-90">AI Analysis Complete for {selectedEvent.name}</p>
            </div>
            
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Current Plan</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-gray-400 mr-2"></span>
                      Weekly long run: 10km
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-gray-400 mr-2"></span>
                      No defined tapering phase
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-gray-400 mr-2"></span>
                      Maintenance focused
                    </li>
                  </ul>
                </div>
                <div className="bg-orange-50 rounded-xl p-5 border border-orange-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <svg className="w-16 h-16 text-[#FF6B4A]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path></svg>
                  </div>
                  <h4 className="text-xs font-bold text-[#FF6B4A] uppercase tracking-wider mb-3">Proposed AI Plan</h4>
                  <ul className="space-y-3 text-sm text-[#0B1B3D] relative z-10 font-medium">
                    <li className="flex items-start">
                      <span className="text-[#FF6B4A] mr-2">↗</span>
                      We will increase your weekly long run ceiling from 10km to {selectedEvent.distance} over the next 12 weeks.
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#FF6B4A] mr-2">⚡</span>
                      We will insert a 2-week tapering phase starting prior to race day to maximize your TSB (Form) score.
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-gray-100">
                <button 
                  onClick={handleCancelPlan}
                  className="px-5 py-2.5 rounded-lg text-gray-500 font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel / Keep Current Plan
                </button>
                <button 
                  onClick={handleApprovePlan}
                  className="px-5 py-2.5 rounded-lg bg-[#FF6B4A] hover:bg-[#e55938] text-white font-semibold shadow-md transition-all flex items-center justify-center"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Approve & Deploy New Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success View */}
      {view === 'success' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#0B1B3D] bg-opacity-40" onClick={() => setView('dashboard')}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center animate-fade-in-up">
            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 className="text-2xl font-bold text-[#0B1B3D] mb-2">Plan Deployed!</h3>
            <p className="text-gray-600 mb-8">
              Your training calendar has been updated. Tomorrow's session is already adjusted based on your new goal.
            </p>
            <button 
              onClick={() => setView('dashboard')}
              className="w-full px-5 py-3 rounded-xl bg-gray-900 text-white font-semibold shadow-md hover:bg-gray-800 transition-all"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      )}
      
      {/* Add custom CSS for animations right here in the component for simplicity */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
