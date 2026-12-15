
function App() {
  return (
    <div className="min-h-screen bg-[#EDE9FE] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#2E1065] text-white min-h-screen p-6">
        <h1 className="text-2xl font-bold mb-10">
          Job<span className="text-[#C4B5FD]">Track</span>
        </h1>

        <nav className="space-y-4">
          <div className="bg-[#8B5CF6] p-3 rounded-xl">
            Dashboard
          </div>

          <div className="p-3 hover:bg-[#4C1D95] rounded-xl cursor-pointer">
            Applications
          </div>

          <div className="p-3 hover:bg-[#4C1D95] rounded-xl cursor-pointer">
            Add Application
          </div>

          <div className="p-3 hover:bg-[#4C1D95] rounded-xl cursor-pointer">
            Settings
          </div>
        </nav>
      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 p-8">
        <h2 className="text-3xl font-bold text-[#2E1065]">
          Dashboard
        </h2>

        <p className="text-gray-500 mt-2">
          Welcome back! Track your job applications here.
        </p>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {[
            ["Total Applications", "24"],
            ["Interviews", "08"],
            ["Accepted", "05"],
            ["Rejected", "03"],
          ].map(([title, number]) => (
            <div
              key={title}
              className="bg-white p-6 rounded-2xl shadow-sm"
            >
              <p className="text-gray-500">{title}</p>
              <h3 className="text-3xl font-bold text-[#6D28D9] mt-3">
                {number}
              </h3>
            </div>
          ))}
        </div>

        {/* Recent Applications */}
        <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">
          <h3 className="text-xl font-bold text-[#2E1065] mb-5">
            Recent Applications
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 border-b">
                  <th className="p-3">Company</th>
                  <th className="p-3">Position</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="p-3 font-medium">Google</td>
                  <td className="p-3">Frontend Developer</td>
                  <td className="p-3 text-purple-600">Interview</td>
                </tr>

                <tr className="border-b">
                  <td className="p-3 font-medium">Microsoft</td>
                  <td className="p-3">Software Engineer</td>
                  <td className="p-3 text-blue-600">Applied</td>
                </tr>

                <tr>
                  <td className="p-3 font-medium">Amazon</td>
                  <td className="p-3">React Developer</td>
                  <td className="p-3 text-green-600">Accepted</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
