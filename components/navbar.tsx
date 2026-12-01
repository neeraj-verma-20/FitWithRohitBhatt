'use client';
import {useState} from 'react';
import {Menu,X,ArrowUpRight} from 'lucide-react';
import {influencer as c} from '@/config/influencer';
export function Logo(){return <span aria-label={c.brandName} className="logo">{c.logo.prefix}<span>{c.logo.name}</span><i>.</i></span>}
const links=[['Home','#home'],['About','#about'],['Programs','#programs'],['Transformations','#transformations']];
export function Navbar(){const [open,setOpen]=useState(false);return <header className="nav"><div className="wrap flex items-center justify-between gap-6 h-[76px]"><a href="#home" aria-label="Home"><Logo/></a><nav aria-label="Main navigation" className="hidden md:flex gap-7 text-sm muted">{links.map(([label,url])=><a key={url} href={url}>{label}</a>)}</nav><a href="#programs" className="btn hidden md:inline-flex">Get started <ArrowUpRight size={16}/></a><button className="md:hidden p-2" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>{open&&<nav id="mobile-nav" className="md:hidden wrap pb-5 flex flex-col gap-4" aria-label="Mobile navigation">{links.map(([label,url])=><a key={url} href={url} onClick={()=>setOpen(false)}>{label}</a>)}<a className="btn" href="#programs" onClick={()=>setOpen(false)}>Get started</a></nav>}</header>}
