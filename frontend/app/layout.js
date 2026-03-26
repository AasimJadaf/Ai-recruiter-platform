import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        
        <main className="container mt-5">{children}</main>
      </body>
    </html>
  );
}