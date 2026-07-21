import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {default:"CineWave",template:"%s | CineWave"},
  description:"Discover licensed, public-domain and officially embedded movies and TV shows.",
  openGraph:{type:"website",siteName:"CineWave"},
  robots:{index:true,follow:true}
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
