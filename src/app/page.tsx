"use client";

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* Decorative shapes */}
      <div className="absolute w-[120px] h-[120px] bg-[#2EC4B6] border-4 border-black rotate-[-15deg] top-[10%] left-[5%] z-0 animate-float" style={{ animationDuration: '6s' }}></div>
      <div className="absolute w-[80px] h-[80px] bg-[#FFBE0B] border-4 border-black rotate-[10deg] top-[20%] right-[10%] z-0 animate-float" style={{ animationDuration: '7s', animationDelay: '0.5s' }}></div>
      <div className="absolute w-[60px] h-[60px] bg-[#FF6B35] border-4 border-black rotate-[25deg] bottom-[15%] left-[8%] z-0 animate-float" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>
      <div className="absolute w-[100px] h-[100px] bg-white border-4 border-black rotate-[-5deg] bottom-[10%] right-[5%] z-0 animate-float" style={{ animationDuration: '8s', animationDelay: '1.5s' }}></div>

      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6 relative z-10 max-md:flex-col max-md:gap-4 max-md:px-5">
        <div className="text-[28px] font-bold bg-[#FF6B35] px-5 py-2 border-4 border-black shadow-[6px_6px_0px_#1a1a1a] rotate-[-2deg] hover:rotate-0 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#1a1a1a] transition-all cursor-pointer">
          CalHrik
        </div>
        <nav className="flex gap-8 max-md:gap-4 max-md:text-sm">
          <a href="#" className="text-[18px] font-semibold no-underline text-black hover:border-2 hover:border-black hover:bg-white transition-all px-4 py-2 max-md:text-sm max-md:px-3">Features</a>
          <a href="#" className="text-[18px] font-semibold no-underline text-black hover:border-2 hover:border-black hover:bg-white transition-all px-4 py-2 max-md:text-sm max-md:px-3">Pricing</a>
          <a href="#" className="text-[18px] font-semibold no-underline text-black hover:border-2 hover:border-black hover:bg-white transition-all px-4 py-2 max-md:text-sm max-md:px-3">About</a>
          <a href="#" className="text-[18px] font-semibold no-underline text-black hover:border-2 hover:border-black hover:bg-white transition-all px-4 py-2 max-md:text-sm max-md:px-3">Login</a>
        </nav>
      </header>

      {/* Hero */}
      <main className="text-center py-[100px] px-5 relative z-10 max-w-[900px] mx-auto max-md:py-[60px]">
        <h1 className="text-[clamp(40px,8vw,72px)] font-bold leading-tight mb-6">
          All your meetings.<br />
          <span className="bg-[#2EC4B6] px-3 py-1 border-4 border-black shadow-[4px_4px_0px_#1a1a1a] inline-block">One place.</span> Zero chaos.
        </h1>
        <p className="text-[clamp(18px,3vw,24px)] text-[#444] max-w-[600px] mx-auto mb-12 leading-relaxed">
          Stop hunting for Zoom links in WhatsApp, Slack, Gmail, and 5 calendars. CalHrik brings every meeting into one clean, intelligent dashboard.
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-6 justify-center flex-wrap mb-8">
          <button className="text-[20px] font-bold px-10 py-5 border-4 border-black bg-[#FF6B35] shadow-[6px_6px_0px_#1a1a1a] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0px_#1a1a1a] transition-all cursor-pointer max-md:w-full max-md:max-w-[280px]">
            Get Early Access
          </button>
          <button className="text-[20px] font-bold px-10 py-5 border-4 border-black bg-white shadow-[6px_6px_0px_#1a1a1a] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0px_#1a1a1a] transition-all cursor-pointer max-md:w-full max-md:max-w-[280px]">
            See How It Works
          </button>
        </div>

        <p className="text-[16px] text-[#666] font-semibold">
          <span className="bg-[#FFBE0B] px-2 py-1 border-2 border-black">Built for founders, operators, and people who don't miss important calls.</span>
        </p>
      </main>

      {/* Features */}
      <section className="py-20 px-5 max-w-[1100px] mx-auto relative z-10">
        <div className="grid grid-cols-3 gap-8 mt-12 max-md:grid-cols-1 max-md:gap-6">
          <div className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_#1a1a1a] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[10px_10px_0px_#1a1a1a] transition-all">
            <div className="w-[60px] h-[60px] flex items-center justify-center text-[32px] border-4 border-black mb-4">📋</div>
            <h3 className="text-[22px] font-bold mb-3">Unified Dashboard</h3>
            <p className="text-[#555] leading-relaxed">See all your meetings from Zoom, Google Meet, Slack, and more in one unified view.</p>
          </div>
          <div className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_#1a1a1a] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[10px_10px_0px_#1a1a1a] transition-all">
            <div className="w-[60px] h-[60px] flex items-center justify-center text-[32px] border-4 border-black mb-4">⚡</div>
            <h3 className="text-[22px] font-bold mb-3">Smart Scheduling</h3>
            <p className="text-[#555] leading-relaxed">AI-powered scheduling that finds the perfect time across all your calendars.</p>
          </div>
          <div className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_#1a1a1a] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[10px_10px_0px_#1a1a1a] transition-all">
            <div className="w-[60px] h-[60px] flex items-center justify-center text-[32px] border-4 border-black mb-4">🔔</div>
            <h3 className="text-[22px] font-bold mb-3">Instant Reminders</h3>
            <p className="text-[#555] leading-relaxed">Never miss a meeting again with smart notifications before any call.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 mt-10 border-t-4 border-black relative z-10">
        <p className="text-[#666] font-semibold">&copy; 2026 <span className="text-[#FF6B35]">CalHrik</span> — All meetings, one place.</p>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}