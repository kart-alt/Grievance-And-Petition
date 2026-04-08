import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, Building2, ChevronRight } from 'lucide-react'

export default function LoginRoleSelector() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D1117] via-[#161B22] to-[#0D1117] flex items-center justify-center p-4">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#F59E0B]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-10 w-96 h-96 bg-[#3B82F6]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#F59E0B] to-[#3B82F6] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">GA</span>
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold text-[#E6EDF3]">GrievanceAI</h1>
              <p className="text-[#7D8590]">Intelligent Complaint Management</p>
            </div>
          </div>
          <p className="text-[#7D8590] text-lg max-w-md mx-auto">
            Choose your login type to access the system
          </p>
        </div>

        {/* Login Options */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Citizen Login */}
          <button
            onClick={() => navigate('/login?role=citizen')}
            className="group relative overflow-hidden bg-[#161B22] border border-[#2A3444] rounded-2xl p-8 hover:border-[#F59E0B] transition-all duration-300 hover:shadow-2xl hover:shadow-[#F59E0B]/20"
          >
            {/* Gradient Background on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#F59E0B]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="relative z-10">
              {/* Icon */}
              <div className="mb-6 inline-block p-4 bg-[#1C2333] rounded-xl group-hover:bg-[#F59E0B]/10 transition-colors">
                <Users size={32} className="text-[#F59E0B]" />
              </div>

              {/* Content */}
              <h2 className="text-2xl font-bold text-[#E6EDF3] mb-3">Citizen Portal</h2>
              <p className="text-[#7D8590] mb-6 text-left">
                File grievances, track complaints, and sign petitions
              </p>

              {/* Features */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-[#7D8590]">
                  ✓ Submit grievances online
                </div>
                <div className="flex items-center gap-2 text-sm text-[#7D8590]">
                  ✓ Track complaint status
                </div>
                <div className="flex items-center gap-2 text-sm text-[#7D8590]">
                  ✓ Sign petitions
                </div>
              </div>

              {/* CTA */}
              <div className="flex items-center gap-2 text-[#F59E0B] font-semibold group-hover:gap-3 transition-all">
                Continue as Citizen
                <ChevronRight size={20} />
              </div>
            </div>
          </button>

          {/* Government Member Login */}
          <button
            onClick={() => navigate('/login?role=govt')}
            className="group relative overflow-hidden bg-[#161B22] border border-[#2A3444] rounded-2xl p-8 hover:border-[#3B82F6] transition-all duration-300 hover:shadow-2xl hover:shadow-[#3B82F6]/20"
          >
            {/* Gradient Background on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="relative z-10">
              {/* Icon */}
              <div className="mb-6 inline-block p-4 bg-[#1C2333] rounded-xl group-hover:bg-[#3B82F6]/10 transition-colors">
                <Building2 size={32} className="text-[#3B82F6]" />
              </div>

              {/* Content */}
              <h2 className="text-2xl font-bold text-[#E6EDF3] mb-3">Government Portal</h2>
              <p className="text-[#7D8590] mb-6 text-left">
                Manage grievances, view analytics, and handle petitions
              </p>

              {/* Features */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-[#7D8590]">
                  ✓ View assigned grievances
                </div>
                <div className="flex items-center gap-2 text-sm text-[#7D8590]">
                  ✓ Analytics & insights
                </div>
                <div className="flex items-center gap-2 text-sm text-[#7D8590]">
                  ✓ Team management
                </div>
              </div>

              {/* CTA */}
              <div className="flex items-center gap-2 text-[#3B82F6] font-semibold group-hover:gap-3 transition-all">
                Continue as Officer
                <ChevronRight size={20} />
              </div>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-[#7D8590] text-sm">
          <p>
            Secure platform powered by AI • All submissions encrypted • Privacy protected
          </p>
        </div>
      </div>
    </div>
  )
}
