import type { Config } from 'tailwindcss';
export default {content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],theme:{extend:{colors:{accent:'var(--accent)',ink:'var(--ink)',paper:'var(--paper)',panel:'var(--panel)'}}},plugins:[]} satisfies Config;
