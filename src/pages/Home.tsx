const Home = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-white">
    <h1 className="text-4xl font-bold mb-4">Welcome to CarRent!</h1>
    <p className="mb-8 text-lg text-gray-700">Find your perfect ride. Rent from trusted owners.</p>
    <a href="/vehicles" className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">Browse Cars</a>
    <div className="mt-12 w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Featured cars placeholder */}
      <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
        <div className="w-32 h-20 bg-gray-200 rounded mb-2" />
        <div className="font-semibold">Tesla Model 3</div>
        <div className="text-sm text-gray-500">Electric</div>
      </div>
      <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
        <div className="w-32 h-20 bg-gray-200 rounded mb-2" />
        <div className="font-semibold">Toyota Corolla</div>
        <div className="text-sm text-gray-500">Sedan</div>
      </div>
      <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
        <div className="w-32 h-20 bg-gray-200 rounded mb-2" />
        <div className="font-semibold">Ford Explorer</div>
        <div className="text-sm text-gray-500">SUV</div>
      </div>
    </div>
  </div>
);

export default Home; 