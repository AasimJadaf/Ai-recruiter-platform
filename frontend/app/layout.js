export const metadata = {
    title: "AI Recruiter Platform",
    description: "AI Powered Recruitment Platform",
  };
  
  export default function RootLayout({ children }) {
    return (
      <html lang="en">
        <body>
          {children}
        </body>
      </html>
    );
  }