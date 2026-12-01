import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
export function Media({src,label,className='',priority=false}:{src:string;label:string;className?:string;priority?:boolean}){return <div className={`media ${className}`}>{src?<Image src={src} alt={label} fill priority={priority} sizes="(max-width: 768px) 100vw, 50vw" className="object-cover"/>:<div className="placeholder"><ImageIcon size={25} strokeWidth={1.3}/><span>{label}</span><small>IMAGE PLACEHOLDER</small></div>}</div>}
