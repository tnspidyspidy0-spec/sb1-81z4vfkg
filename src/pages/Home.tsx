import { Star, Users, Calendar, CheckCircle, Mail } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const { user, signInWithGoogle } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Catering Boys Service
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Professional and trained catering staff for all your events. We provide experienced catering boys for marriages, functions, birthday parties, and corporate events.
          </p>

          {!user ? (
            <button
              onClick={signInWithGoogle}
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition shadow-lg inline-flex items-center gap-2"
            >
              <Mail className="h-5 w-5" />
              Login with Gmail
            </button>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('booking')}
                className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition shadow-lg"
              >
                Book Now
              </button>
              <button
                onClick={() => onNavigate('workers')}
                className="bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-50 transition shadow-lg"
              >
                View Worker List
              </button>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Experienced Staff</h3>
            <p className="text-gray-600">
              Our catering boys are professionally trained and have years of experience in handling all types of events.
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Quick Booking</h3>
            <p className="text-gray-600">
              Easy and fast booking process. Get confirmation within minutes and secure your staff for your event date.
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">All Events Covered</h3>
            <p className="text-gray-600">
              From marriages to birthday parties, corporate functions to private events - we cover everything.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-8 sm:p-12 shadow-lg mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Why Choose Us?</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <Star className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Professional Service</h4>
                <p className="text-gray-600">Well-trained staff with excellent hospitality skills</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Star className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Verified Workers</h4>
                <p className="text-gray-600">All staff members are background verified</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Star className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Flexible Timing</h4>
                <p className="text-gray-600">Available for all shifts and durations</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Star className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Affordable Rates</h4>
                <p className="text-gray-600">Competitive pricing with no hidden charges</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center bg-green-600 text-white rounded-xl p-8 sm:p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Hire Catering Boys?</h2>
          <p className="text-lg mb-6 text-green-50">
            {!user
              ? 'Login with your Gmail account to get started'
              : 'Book now or browse our worker list to find the perfect staff for your event'
            }
          </p>
          {!user ? (
            <button
              onClick={signInWithGoogle}
              className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-50 transition shadow-lg inline-flex items-center gap-2"
            >
              <Mail className="h-5 w-5" />
              Login with Gmail
            </button>
          ) : (
            <button
              onClick={() => onNavigate('booking')}
              className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-50 transition shadow-lg"
            >
              Book Your Staff Now
            </button>
          )}
        </div>
      </div>

      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 mb-2">Contact us: tnspidyspidy0@gmail.com</p>
          <p className="text-gray-500 text-sm">© 2024 Catering Boys Service. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
