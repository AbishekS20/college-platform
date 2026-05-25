export default function DetailsPage() {
  return (
    <div className="min-h-screen p-8 bg-blue-50">
      <h1 className="text-4xl font-bold mb-6">NIT Calicut</h1>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold">Overview</h2>
        <p className="mt-2">Top engineering college in Kerala.</p>

        <h2 className="text-2xl font-semibold mt-6">Courses</h2>
        <p>CSE, ECE, Mechanical, Civil</p>

        <h2 className="text-2xl font-semibold mt-6">Placements</h2>
        <p>Average Package: ₹14 LPA</p>

        <h2 className="text-2xl font-semibold mt-6">Reviews</h2>
        <p>⭐ 4.7/5</p>
      </div>
    </div>
  );
}