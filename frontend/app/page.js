export default function Home() {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        
        <h1 className="text-4xl font-bold mb-4">
          AI Recruiter Platform
        </h1>
  
        <p className="text-gray-600 mb-6">
          Build your profile with AI instead of uploading resumes
        </p>
  
        <div className="flex gap-4">
          <a
            href="/signup"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg"
          >
            Get Started
          </a>
  
          <a
            href="/recruiter"
            className="px-6 py-3 bg-black text-white rounded-lg"
          >
            Recruiter Dashboard
          </a>
        </div>
  
      </div>
    );
  }