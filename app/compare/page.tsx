export default function ComparePage() {
  return (
    <div className="min-h-screen p-8 bg-purple-50">
      <h1 className="text-4xl font-bold mb-8">Compare Colleges</h1>

      <table className="w-full bg-white shadow-lg rounded-xl">
        <thead>
          <tr>
            <th>NIT Calicut</th>
            <th>IIT Madras</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>₹1.5L</td><td>₹2L</td></tr>
          <tr><td>4.7⭐</td><td>4.9⭐</td></tr>
          <tr><td>Kerala</td><td>Chennai</td></tr>
        </tbody>
      </table>
    </div>
  );
}