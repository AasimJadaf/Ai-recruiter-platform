export default function Navbar() {
    return (
      <nav className="flex justify-between px-10 py-4 bg-black text-white">
        <h1 className="font-bold">AI Recruiter</h1>
  
        <div className="flex gap-6">
          <a href="/">Home</a>
          <a href="/profile-builder">Build Profile</a>
          <a href="/recruiter">Recruiters</a>
        </div>
      </nav>
    );
  }