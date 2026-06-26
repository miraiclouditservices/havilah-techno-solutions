import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import '../styles/animations.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Havilah Techno Solutions - IT Solutions, Services & Products',
  description:
    'Reliable source for Network Consulting Services, Enterprise Networking Solutions for end-to-end IT solutions such as IT Network & Infrastructure and Network Management Services in Hyderabad.',
  keywords: 'IT Solutions, IT Services, IT Products, Network Consulting, Hyderabad',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}