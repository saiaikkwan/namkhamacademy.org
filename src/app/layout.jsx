import './globals.css';

export const metadata = {
  title: 'Namkham Academy - English School in Shan State, Myanmar',
  description: 'Quality English education in Namkham, Shan State, Myanmar.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
        <link rel="icon" type="image/svg+xml" href="/logo.svg" />
      </head>
      <body className="bg-black text-white font-sans antialiased">{children}</body>
    </html>
  );
}