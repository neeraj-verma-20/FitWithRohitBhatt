import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { influencer as c } from '@/config/influencer';
import './globals.css';
export const metadata:Metadata={title:`${c.brandName} | Online Fitness Coaching`,description:c.seo.description,robots:c.demo?{index:false,follow:false}:{index:true,follow:true},openGraph:{title:c.brandName,description:c.seo.description,type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body style={{'--accent':c.theme.accent,'--ink':c.theme.ink,'--paper':c.theme.paper,'--panel':c.theme.panel} as CSSProperties}>{children}</body></html>}
