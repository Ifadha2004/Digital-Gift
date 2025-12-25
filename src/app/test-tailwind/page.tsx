export default function TestPage() {
  return (
    <div className="min-h-screen p-8 bg-[#0A0A0F]">
      <h1 className="text-4xl font-bold text-white mb-6">Tailwind Test</h1>
      
      {/* Test with hex colors */}
      <div className="p-4 bg-[#FF6B8B] text-white rounded-lg mb-4">
        This should be pink if Tailwind works
      </div>
      
      <div className="p-4 bg-[#6B48FF] text-white rounded-lg mb-4">
        This should be purple if Tailwind works
      </div>
      
      <div className="p-4 bg-[#00D4AA] text-black rounded-lg">
        This should be teal if Tailwind works
      </div>
       
      {/* Test Tailwind utility classes */}
      <div className="mt-8">
        <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition">
          Hover me
        </button>
      </div>
    </div>
  )
}