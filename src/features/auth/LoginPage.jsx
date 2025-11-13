import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { LogIn, UserPlus, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useStore } from '../../store/useStore.js';
import axios from 'axios';
import api from '../../lib/api.js';
// *** ADDED THIS IMPORT ***
import Silk from '../../components/backgrounds/Silk.jsx'; 

// TEMP: Ensure isLoggedIn exists in store
if (useStore.getState().isLoggedIn === undefined) {
    useStore.setState({ isLoggedIn: false }); // Start logged out if not set
}


export const LoginPage = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm(); // Added watch
  const setIsLoggedIn = () => useStore.setState({ isLoggedIn: true }); // TEMP LOGIN SIMULATION
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const theme = useStore(state => state.theme); // Get theme for background color

const onSubmit = async (data) => {
  setIsLoading(true);
  setApiError(null);

  const endpoint = isLoginView ? '/users/login' : '/users/signup';

  try {
    const response = await axios.post(`http://localhost:4000/api${endpoint}`, data);

    console.log("Response:", response.data);
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));

    setIsLoggedIn(); // set state in your store
  } catch (err) {
    setApiError(err.response?.data?.message || err.message || "An error occurred");
  } finally {
    setIsLoading(false);
  }
};

  const toggleView = () => {
    setIsLoginView(!isLoginView);
    setShowPassword(false);
    setApiError(null);
    reset();
  };

  // Define background colors based on theme
  const silkColor = theme === 'dark' ? '#5220FF' : '#E2E8F0'; // Dark gray for dark, Light gray for light

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden p-4">
       {/* --- Silk Background --- */}
       <div className="absolute inset-0 z-0">
          <Silk
            speed={3}
            scale={1.2}
            color={silkColor}
            noiseIntensity={1.0}
            rotation={0.1}
          />
       </div>
       {/* Ensure the form is above the background */}
       <motion.div
         key={isLoginView ? 'login' : 'signup'} // Add key for smooth transition
         initial={{ opacity: 0, y: -30 }}
         animate={{ opacity: 1, y: 0 }}
         exit={{ opacity: 0, y: 30 }}
         transition={{ duration: 0.4 }}
         className="relative z-10 w-full max-w-md bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700" // Added backdrop blur & slight transparency
       >
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-6">
          {isLoginView ? 'Welcome to SpendWise!' : 'Create Account'}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Email Field */}
          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
            <input
              id="email"
              type="email"
              {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } })}
              className={`mt-1 block w-full bg-white/70 dark:bg-gray-700/70 border ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 transition-colors placeholder-gray-400 dark:placeholder-gray-500`} // Adjusted bg transparency
              placeholder="you@example.com"
              aria-invalid={errors.email ? "true" : "false"}
            />
            {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
          </div>

          {/* Password Field */}
          <div className="relative">
            <label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Password must be at least 6 characters' } })}
              className={`mt-1 block w-full bg-white/70 dark:bg-gray-700/70 border ${errors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 transition-colors pr-10 placeholder-gray-400 dark:placeholder-gray-500`} // Adjusted bg transparency
              placeholder="••••••••"
              aria-invalid={errors.password ? "true" : "false"}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 top-6 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
             {errors.password && <span className="text-red-500 text-xs mt-1">{errors.password.message}</span>}
          </div>

          {/* Confirm Password (Sign Up Only) */}
          {!isLoginView && (
            <div>
              <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                {...register('confirmPassword', {
                   required: 'Please confirm your password',
                   validate: value => value === watch('password') || "Passwords don't match" // Added validation
                })}
                className={`mt-1 block w-full bg-white/70 dark:bg-gray-700/70 border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 transition-colors placeholder-gray-400 dark:placeholder-gray-500`} // Adjusted bg transparency
                placeholder="••••••••"
                 aria-invalid={errors.confirmPassword ? "true" : "false"}
              />
               {errors.confirmPassword && <span className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</span>}
            </div>
          )}

           {/* API Error Display */}
           {apiError && (
              <motion.div
                initial={{ opacity: 0}}
                animate={{ opacity: 1}}
                className="text-red-600 dark:text-red-400 text-sm text-center bg-red-100 dark:bg-red-900/30 p-2 rounded-lg border border-red-300 dark:border-red-700" // Enhanced error styling
              >
                {apiError}
              </motion.div>
           )}

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
          >
            {isLoading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                <Loader2 className="h-5 w-5" />
              </motion.div>
            ) : (isLoginView ? <LogIn className="h-5 w-5" /> : <UserPlus className="h-5 w-5" />)}
            {isLoading ? 'Processing...' : (isLoginView ? 'Log In' : 'Sign Up')}
          </motion.button>
        </form>

        {/* Toggle Button */}
        <div className="text-center mt-6">
          <button
            onClick={toggleView}
            className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-colors"
          >
            {isLoginView ? 'Need an account? Sign Up' : 'Already have an account? Log In'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

