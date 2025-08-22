import React, { useState } from 'react';
import { Eye, EyeOff, ShoppingCart, Headphones } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password, rememberMe });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-pink-100">
      
      <div className="fixed left-6 top-1/2 transform -translate-y-1/2 space-y-4">
        <div className="w-12 h-12 bg-cyan-400 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-cyan-500 transition-colors">
          <Headphones className="w-6 h-6 text-white" />
        </div>
        <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-green-500 transition-colors">
          <ShoppingCart className="w-6 h-6 text-white" />
        </div>
      </div>

      
      <div className="flex min-h-screen">
        
        <div className="flex-1 relative overflow-hidden">
          
          <h1 className="absolute top-8 left-8 text-4xl font-bold text-gray-800">
            Login
          </h1>

          
          <div className="absolute top-20 right-32 w-4 h-4 bg-pink-400 rounded-full opacity-60"></div>

        
          <div className="absolute bottom-0 left-0 w-full h-full flex items-end justify-center">
            <div className="w-80 h-96 bg-gradient-to-t from-blue-200 to-pink-200 rounded-t-full opacity-30 transform translate-y-20"></div>
          </div>
          
          
          <div className="absolute bottom-32 left-1/3 transform -translate-x-1/2">
            <div className="w-64 h-80 bg-gradient-to-br from-indigo-300 to-purple-300 rounded-lg shadow-2xl flex items-center justify-center">
              <span className="text-white text-lg font-semibold">Happy Customer</span>
            </div>
          </div>
        </div>

        
        <div className="flex-1 flex items-center justify-center px-8">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Login</h2>
              <p className="text-gray-500">welcome please login to your account</p>
            </div>

            <div className="space-y-6">
              
              <div>
                <div className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-pink-400 focus:outline-none transition-colors"
                />
              </div>

              
              <div>
                <div className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-pink-400 focus:outline-none transition-colors pr-12"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setRememberMe(!rememberMe)}>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-pink-400 border-gray-300 rounded focus:ring-pink-400"
                  />
                  <span className="text-sm text-gray-600">Remember Me</span>
                </div>
                <div className="text-sm text-pink-500 hover:text-pink-600 font-medium cursor-pointer">
                  Forgot Password
                </div>
              </div>

              
              <div className="flex space-x-4">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-black text-white py-3 px-6 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
                >
                  SIGN IN
                </button>
                <button
                  className="flex-1 bg-transparent border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:border-gray-400 transition-colors"
                >
                  REGISTER
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}