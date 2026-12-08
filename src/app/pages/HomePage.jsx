"use client";

import {
  Plus,
  Clock3,
  ArrowRight,
} from "lucide-react";

export default function HomePage({ onStartDesign }) {
  return (
    <div className="min-h-screen bg-[#F8F5EF] p-8 pb-28">

      {/* Header */}
      <div className="mb-10">
        <p className="text-gray-500 text-sm uppercase tracking-[0.3em]">
          Welcome Back
        </p>

        <h1 className="text-5xl font-light mt-2 text-[#2D2A26]">
          Graceful
        </h1>

        <p className="text-gray-500 mt-3">
          Continue designing beautiful spaces.
        </p>
      </div>

      {/* Continue Project */}

      <button
        type="button"
        onClick={onStartDesign}
        className="w-full p-6 mb-8 text-left bg-white shadow-sm rounded-3xl"
      >

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm text-gray-500">
              Continue Project
            </p>

            <h2 className="text-2xl font-semibold mt-1">
              Modern Kitchen
            </h2>

            <p className="text-gray-500 mt-2">
              Last edited yesterday
            </p>

          </div>

          <ArrowRight className="w-7 h-7 text-[#B08D57]" />

        </div>

      </button>

      {/* Recent Consultations */}

      <div className="mb-10">

        <h3 className="text-xl font-semibold mb-4 text-[#2D2A26]">
          Recent Consultations
        </h3>

        <div className="space-y-4">

          {[
            "Primary Bedroom",
            "Living Room",
            "Dining Room"
          ].map((room) => (

            <div
              key={room}
              className="bg-white rounded-2xl p-5 shadow-sm flex justify-between items-center"
            >

              <div>

                <h4 className="font-medium">
                  {room}
                </h4>

                <p className="text-gray-500 text-sm flex items-center gap-2 mt-1">
                  <Clock3 size={14} />
                  Saved Consultation
                </p>

              </div>

              <ArrowRight />

            </div>

          ))}

        </div>

      </div>

      {/* New Consultation */}

      <button
        type="button"
        onClick={onStartDesign}
        className="w-full bg-[#B08D57] hover:bg-[#9E7D4B] text-white rounded-2xl py-4 text-lg font-medium flex justify-center items-center gap-2 transition"
      >

        <Plus />

        Start New Design

      </button>

    </div>
  );
}