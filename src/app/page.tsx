const Home = () => {
  return (
    <div className="text-center">
      {/* Hero Section */}
      <img
        src="/banner1.jpg"
        alt="business"
        className="w-full h-64 object-cover rounded-lg shadow-md"
      />
      <h2 className="mt-6 text-3xl font-bold">Bogatti</h2>
      <p className="text-gray-600 mt-2">
        A sleek sports car designed for speed and performance on highways.

Equipped with advanced aerodynamics and powerful engines.

Perfect for thrill-seekers who enjoy luxury and adrenaline together.
      </p>

      {/* Featured Products Section */}
      <h3 className="mt-10 text-2xl font-bold">Our Featured Products</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="border rounded-lg shadow p-4">
          <img src="/car1.jpg" alt="Product 1" className="w-full h-40 object-cover rounded" />
          <h4 className="mt-2 font-bold">best car</h4>
          <p className="text-gray-600">A sleek sports car designed for speed and performance on highways.

Equipped with advanced aerodynamics and powerful engines.

Perfect for thrill-seekers who enjoy luxury and adrenaline together.</p>
        </div>

        <div className="border rounded-lg shadow p-4">
          <img src="/car2.jpg" alt="Product 2" className="w-full h-40 object-cover rounded" />
          <h4 className="mt-2 font-bold">my favourite car</h4>
          <p className="text-gray-600">A versatile SUV built for comfort, safety, and family trips.

Spacious interior with modern infotainment and storage capacity.

Ideal for long journeys, city rides, and off-road adventures.</p>
        </div>

        <div className="border rounded-lg shadow p-4">
          <img src="/car3.jpg" alt="Product 3" className="w-full h-40 object-cover rounded" />
          <h4 className="mt-2 font-bold">Best collection product</h4>
          <p className="text-gray-600">An eco-friendly car powered by clean electric energy.

Offers quiet driving, low running costs, and zero emissions.

A smart choice for a sustainable and future-ready lifestyle.</p>
        </div>
      </div>
    </div>
  );
};
export default Home;
