import React from 'react';
import { Link } from 'react-router-dom';
import { Video, Calendar, Clock, Users } from 'lucide-react';

const Meetings = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-black">
      <div className="container mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-white mb-4">Meetings</h1>
        <p className="text-gray-400">Manage your meetings here</p>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800/50 rounded-xl p-6">
            <Video className="w-12 h-12 text-blue-500 mb-3" />
            <h3 className="text-xl font-semibold text-white">Start a Meeting</h3>
            <p className="text-gray-400 mt-2">Create a new instant meeting</p>
            <Link to="/create" className="mt-4 inline-block px-4 py-2 bg-blue-500 rounded-lg">
              Start Now
            </Link>
          </div>
          
          <div className="bg-gray-800/50 rounded-xl p-6">
            <Calendar className="w-12 h-12 text-purple-500 mb-3" />
            <h3 className="text-xl font-semibold text-white">Schedule</h3>
            <p className="text-gray-400 mt-2">Plan meetings for later</p>
            <Link to="/create" className="mt-4 inline-block px-4 py-2 bg-gray-600 rounded-lg">
              Schedule
            </Link>
          </div>
          
          <div className="bg-gray-800/50 rounded-xl p-6">
            <Clock className="w-12 h-12 text-green-500 mb-3" />
            <h3 className="text-xl font-semibold text-white">Join</h3>
            <p className="text-gray-400 mt-2">Enter a meeting ID to join</p>
            <Link to="/join/example" className="mt-4 inline-block px-4 py-2 bg-gray-600 rounded-lg">
              Join Meeting
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Meetings;