"use client";

import { AllData } from "../data/BackgroundGradient/AllData";

export default function GradientShowcase() {

  return (
    <div className="min-h-screen  text-gray-800">
      <main className="container mx-auto px-4 py-8">
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Beautiful Gradients for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Modern Design
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Discover carefully curated gradients and color palettes to enhance
            your next project.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium">
              Explore Library
            </button>
            <button className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors">
              View Documentation
            </button>
          </div>
        </section>
      </main>
      
    </div>
   
  );
}
