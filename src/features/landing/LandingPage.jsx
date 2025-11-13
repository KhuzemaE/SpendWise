import React from "react";
import { motion } from "framer-motion";
import { LogIn, ArrowRight, BarChart3, Target, ShieldCheck, TrendingUp, Wallet } from "lucide-react";

export const LandingPage = ({ setLanding }) => {
  const handleAccess = () => {
    if (setLanding) {
      setLanding(false);
    } else {
      console.error("setLanding prop missing. Cannot transition to login.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-950 text-gray-100 overflow-x-hidden relative">
      {/* --- Header --- */}
      <header className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur-sm shadow-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <a
            href="#"
            className="flex items-center space-x-2 text-2xl font-extrabold text-indigo-400"
          >
            <Wallet className="w-6 h-6" />
            <span>SpendWise</span>
          </a>
          <button
            onClick={handleAccess}
            className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition transform hover:scale-105 inline-flex items-center space-x-2"
          >
            <LogIn className="w-4 h-4" />
            <span>Log In</span>
          </button>
        </div>
      </header>

      {/* --- Hero Section --- */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex-grow pt-24 pb-32 text-center hero-gradient relative"
        style={{
          backgroundImage:
            "radial-gradient(at 0% 0%, #1e293b 0%, transparent 50%), radial-gradient(at 100% 100%, #4f46e5 0%, transparent 50%)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <h1 className="text-7xl md:text-8xl font-extrabold leading-tight mb-6">
            Spend Smarter with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
              SpendWise
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-3xl mx-auto">
            Track every rupee, understand your spending patterns, and reach your
            goals with precision. SpendWise brings{" "}
            <strong>budget monitoring</strong>,{" "}
            <strong>smart analytics</strong>, and{" "}
            <strong>subscription control</strong> — all in one clean dashboard.
          </p>
          <div className="space-x-4">
            <motion.button
              onClick={handleAccess}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-indigo-600 text-white text-xl font-bold rounded-xl shadow-2xl hover:bg-indigo-700 transition transform inline-flex items-center space-x-3"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <a
              href="#features"
              className="px-8 py-4 bg-gray-700 text-gray-200 text-lg font-bold rounded-xl shadow-lg hover:bg-gray-600 transition inline-flex items-center"
            >
              Explore Features
            </a>
          </div>
        </div>
      </motion.section>

      {/* --- Features Section --- */}
      <section
        id="features"
        className="py-24 bg-gray-900 border-t border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-extrabold text-center mb-4">
            What Makes SpendWise Different
          </h2>
          <p className="text-xl text-gray-400 text-center mb-16">
            A complete financial ecosystem to help you track, plan, and grow —
            powered by real-time insights and simplicity.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Feature 1: Smart Insights */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6 }}
              className="p-6 rounded-2xl border border-indigo-700/50 shadow-2xl backdrop-blur-md bg-gray-800/70 hover:border-indigo-500 transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="text-indigo-400 mb-4 flex justify-center">
                <BarChart3 className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold mb-3 text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400">
                Visual Expense Insights
              </h3>
              <p className="text-gray-300 text-center">
                Track where your money goes using intuitive{" "}
                <strong>pie charts</strong>, <strong>bar graphs</strong>, and{" "}
                <strong>trend analytics</strong> to make smarter choices.
              </p>
              <ul className="text-sm text-gray-400 mt-4 space-y-2 list-disc list-inside">
                <li>Visualize monthly expense breakdowns</li>
                <li>Discover spending patterns instantly</li>
                <li>Compare trends with one glance</li>
              </ul>
            </motion.div>

            {/* Feature 2: Budget & Goals */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 rounded-2xl border border-indigo-700/50 shadow-2xl backdrop-blur-md bg-gray-800/70 hover:border-indigo-500 transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="text-indigo-400 mb-4 flex justify-center">
                <Target className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold mb-3 text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                Smart Budget & Goals
              </h3>
              <p className="text-gray-300 text-center">
                Plan ahead and let SpendWise guide you. Set personalized budgets
                and financial goals — we’ll even suggest{" "}
                <strong>how much to save</strong> based on your spending habits.
              </p>
              <ul className="text-sm text-gray-400 mt-4 space-y-2 list-disc list-inside">
                <li>Custom monthly category budgets</li>
                <li>Goal progress tracking with suggestions</li>
                <li>Smart alerts when nearing limits</li>
              </ul>
            </motion.div>

            {/* Feature 3: Subscription Tracking */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 rounded-2xl border border-indigo-700/50 shadow-2xl backdrop-blur-md bg-gray-800/70 hover:border-indigo-500 transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="text-indigo-400 mb-4 flex justify-center">
                <TrendingUp className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold mb-3 text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-500">
                Subscription Burn Rate
              </h3>
              <p className="text-gray-300 text-center">
                Stay ahead of recurring costs — Netflix, Spotify, or Prime — and
                know exactly how much your monthly subscriptions impact your
                wallet.
              </p>
              <ul className="text-sm text-gray-400 mt-4 space-y-2 list-disc list-inside">
                <li>Track active subscriptions in one view</li>
                <li>View monthly burn rate instantly</li>
                <li>Plan better by eliminating unused services</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- CTA Section --- */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-4xl mx-auto text-center px-4 border border-indigo-600/50 p-10 rounded-2xl shadow-xl">
          <h2 className="text-5xl font-extrabold mb-4">
            Ready to Master Your Money?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Stop wondering where your money goes. Track, plan, and save with
            clarity. It all begins here — with <strong>SpendWise</strong>.
          </p>
          <motion.button
            onClick={handleAccess}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 bg-indigo-600 text-white text-xl font-bold rounded-xl shadow-2xl hover:bg-indigo-700 transition transform inline-flex items-center space-x-3"
          >
            <span>Access SpendWise</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-gray-900 border-t border-gray-800 p-8 flex-shrink-0">
        <div className="max-w-7xl mx-auto text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} SpendWise. Built to make your money
          work smarter.
        </div>
      </footer>
    </div>
  );
};
