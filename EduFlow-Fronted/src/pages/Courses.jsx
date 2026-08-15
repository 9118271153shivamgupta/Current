const Courses = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-4">All Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-semibold text-lg">React & Tailwind Masterclass</h3>
          <p className="text-sm text-slate-500 mt-1">Learn modern UI development.</p>
        </div>
      </div>
    </div>
  );
};

export default Courses;