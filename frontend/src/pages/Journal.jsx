function Journal() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">
        <h1 className="text-4xl font-bold text-green-600">
          📖 Journal
        </h1>

        <p className="mt-4 text-gray-600">
          Write your daily thoughts and feelings here.
        </p>
      </div>
    </div>
  );
}

export default Journal;