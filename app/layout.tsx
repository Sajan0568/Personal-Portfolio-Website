import type { Metadata } from 'next'; import './globals.css'; import { Navbar } from '../components/Navbar'; import { Footer } from '../components/Footer';
export const metadata: Metadata={title:{default:'SajanClicks — The AI Edge for Modern Brands',template:'%s — SajanClicks'},description:'AI marketing strategy, content systems, and performance consulting by Sajan Chhetri.',icons:{icon:'/favicon.png',shortcut:'/favicon.png',apple:'/favicon.png'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Navbar/>{children}<Footer/></body></html>}
