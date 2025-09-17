import React from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Zap, Wallet } from "lucide-react"; // nice icons

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="w-full flex justify-between items-center shadow px-6 sm:px-16 py-4 bg-white">
        <div className="text-2xl font-bold text-blue-600">Payments App</div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/signup")}
            className="rounded-lg bg-blue-600 hover:bg-blue-700 text-white py-2 px-5 font-medium transition"
          >
            Signup
          </button>
          <button
            onClick={() => navigate("/signin")}
            className="rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 py-2 px-5 font-medium transition"
          >
            Signin
          </button>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-grow flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-blue-50 to-slate-200">
        <h1 className="font-extrabold text-4xl sm:text-5xl mb-4 text-gray-800">
          Manage Your Money <span className="text-blue-600">Effortlessly</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 mb-6 max-w-xl">
          A safe and secure way to transfer money, track spending, and stay in
          control of your finances—all in one place.
        </p>
        <button
          onClick={() => navigate("/signup")}
          className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 text-lg transition"
        >
          Get Started
        </button>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 max-w-4xl">
          <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
            <Shield className="mx-auto text-blue-600 w-10 h-10 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Secure Transfers</h3>
            <p className="text-gray-600 text-sm">
              End-to-end encryption ensures your money is always safe.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
            <Zap className="mx-auto text-blue-600 w-10 h-10 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Fast Payments</h3>
            <p className="text-gray-600 text-sm">
              Send and receive money instantly with just a few clicks.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
            <Wallet className="mx-auto text-blue-600 w-10 h-10 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Smart Tracking</h3>
            <p className="text-gray-600 text-sm">
              Track your spending and manage budgets effortlessly.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white py-6 flex flex-col sm:flex-row justify-between items-center px-6 sm:px-16 shadow-inner">
        <div className="text-sm text-gray-500">
          © 2025 Payments App. All rights reserved.
        </div>
        <div className="flex gap-4 mt-3 sm:mt-0">
          <a href="#" className="text-sm text-blue-600 hover:underline">
            Privacy
          </a>
          <a href="#" className="text-sm text-blue-600 hover:underline">
            Terms
          </a>
          <a href="#" className="text-sm text-blue-600 hover:underline">
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
