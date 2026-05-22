export default function Home() {
  return (
    <main className="min-h-screen px-6 py-12">

      <div className="max-w-6xl mx-auto space-y-12 fade">

        <section className="card p-10 text-center">
          <h1
            className="glitch text-5xl"
            data-text="VINCENT MONTANO"
          >
            VINCENT MONTANO
          </h1>

          <p className="text-red-500 tracking-widest mt-3">
            SYSTEM ANALYST // LEARNER // ENGINEERING PATH
          </p>

          <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
            Aspiring software developer focused on system behavior,
            reverse engineering fundamentals, C++ programming, and IT troubleshooting.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-6">

          <div className="card p-6">
            <h2 className="text-xl font-bold mb-3">PROFILE</h2>
            <p className="text-gray-300">
              Strong background in remote support, communication,
              and structured problem solving in technical environments.
            </p>
          </div>

          <div className="card p-6">
            <h2 className="text-xl font-bold mb-3">CURRENT FOCUS</h2>
            <ul className="text-gray-300 space-y-2">
              <li>• C++ Programming</li>
              <li>• Reverse Engineering Basics</li>
              <li>• System Debugging</li>
              <li>• Software Behavior Analysis</li>
            </ul>
          </div>

        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold mb-4">CORE SYSTEMS</h2>

          <div className="grid md:grid-cols-3 gap-3">
            {[
              "Customer Support",
              "Windows Systems",
              "Problem Solving",
              "Communication",
              "Fast Learning",
              "C++",
              "Reverse Engineering",
              "Debugging",
              "System Analysis"
            ].map((s) => (
              <div
                key={s}
                className="border border-[#1a1a1a] p-3 rounded-lg hover:border-red-500 transition"
              >
                {s}
              </div>
            ))}
          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold mb-4">PROJECTS / LEARNING</h2>

          <div className="space-y-4">

            <div className="border border-[#1a1a1a] p-4 rounded-lg hover:border-red-500">
              <h3 className="font-semibold">C++ Learning Path</h3>
              <p className="text-gray-400 text-sm">
                Studying fundamentals: memory, pointers, structures.
              </p>
            </div>

            <div className="border border-[#1a1a1a] p-4 rounded-lg hover:border-red-500">
              <h3 className="font-semibold">Reverse Engineering Basics</h3>
              <p className="text-gray-400 text-sm">
                Understanding application behavior and debugging tools.
              </p>
            </div>

          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold mb-4">EXPERIENCE TIMELINE</h2>

          <div className="space-y-3 text-gray-300">
            <div>
              <p className="font-semibold text-white">
                Community Support Staff (Remote)
              </p>
              <p className="text-sm text-gray-400">2025 - Present</p>
              <p className="text-sm mt-2">
                Managed user support, troubleshooting, and communication workflows.
              </p>
            </div>
          </div>
        </section>

        <footer className="text-center border-t border-[#1a1a1a] pt-10">
          <p className="text-gray-400">CONTACT</p>
          <p className="text-red-500 mt-2">
            goingblackyt2@gmail.com
          </p>
        </footer>

      </div>
    </main>
  );
}