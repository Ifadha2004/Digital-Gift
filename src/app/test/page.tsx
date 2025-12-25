export default function TestPage() {
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-6">Tailwind Test Page</h1>
      
      <div className="space-y-4">
        {/* Test Tailwind default classes */}
        <div className="p-4 bg-red-500 text-white rounded-lg">
          Red box - Tailwind default color
        </div>
        
        <div className="p-4 bg-blue-500 text-white rounded-lg">
          Blue box - Tailwind default color
        </div>
        
        {/* Test your custom colors */}
        <div className="p-4 bg-primary text-white rounded-lg">
          Primary Color Test (should be pink)
        </div>
        
        <div className="p-4 bg-secondary text-white rounded-lg">
          Secondary Color Test (should be purple)
        </div>
        
        <div className="p-4 bg-accent text-black rounded-lg">
          Accent Color Test (should be teal)
        </div>
        
        <div className="p-4 bg-dark text-light rounded-lg">
          Dark/Light Colors Test
        </div>
        
        <h2 className="text-2xl font-bold text-gradient">
          Gradient Text Test
        </h2>
        
        {/* Test animations */}
        <div className="p-4 bg-primary text-white rounded-lg animate-pulse">
          Pulsing animation
        </div>
        
        <div className="p-4 bg-secondary text-white rounded-lg animate-float-slow">
          Floating animation
        </div>
      </div>
    </div>
  )
}