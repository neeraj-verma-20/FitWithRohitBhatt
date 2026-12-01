// export type Program = {id:string; title:string; duration:string; description:string; price:number; image:string; featured?:boolean};
// export const influencer = {
//  brandName:'FitWithRohitBhatt', logo:{prefix:'FitWith',name:'RohitBhatt'}, name:'Rohit Bhatt',
//  theme:{accent:'#c7fa42',ink:'#101110',paper:'#ffffff',panel:'#191b18'},
//  seo:{description:'Explore online fitness coaching programs for fat loss, muscle building and personalized training.'},
//  hero:{eyebrow:'ONLINE FITNESS COACHING',headline:['Build strength.','Own your','transformation.'],intro:'Train with purpose, build sustainable habits and work toward a stronger version of yourself with online fitness coaching.',image:''},
//  biography:'Meet Rohit Bhatt. This is a preview of a personal fitness coaching platform designed around structured training, practical nutrition and sustainable progress. An approved coach biography will be added here.',
//  philosophy:'Progress over perfection. Build a routine that fits your life, with clear goals and consistent effort.',
//  aboutImage:'', currency:'INR', locale:'en-IN',
//  socials:{instagram:'',youtube:'',whatsapp:''}, contact:{email:'',phone:''},
//  programs:[
//  {id:'fat-loss',title:'Fat Loss Blueprint',duration:'8 weeks',description:'Structured workouts and sustainable nutrition habits to support your fat loss goals.',price:1999,image:''},
//  {id:'muscle',title:'Muscle Building',duration:'12 weeks',description:'Progressive resistance training and practical nutrition guidance for building strength.',price:2999,image:'',featured:true},
//  {id:'personal',title:'1:1 Personal Coaching',duration:'4 weeks',description:'A personalized training plan, check-ins and guidance tailored to your routine.',price:4999,image:''}
//  ] as Program[],
//  transformations:[{title:'Transformation 01',before:'',after:''},{title:'Transformation 02',before:'',after:''}],
//  testimonials:[{name:'Client name pending',quote:'Verified client feedback will appear here.',image:''},{name:'Client name pending',quote:'Verified client feedback will appear here.',image:''},{name:'Client name pending',quote:'Verified client feedback will appear here.',image:''}],
//  benefits:[{icon:'workout',title:'Personalized workouts',description:'Structured training adapted to your goals and experience.'},{icon:'nutrition',title:'Nutrition guidance',description:'Practical habits that fit your everyday life.'},{icon:'accountability',title:'Accountability',description:'Stay consistent with a clear plan and regular check-ins.'},{icon:'progress',title:'Progress tracking',description:'Monitor your training and adjust as you improve.'}],
//  faqs:[{q:'Do I need a gym membership?',a:'Equipment requirements will depend on the selected program. Confirm your available equipment with the coach before enrolling.'},{q:'Can beginners join?',a:'Programs are intended to support different experience levels. Confirm the appropriate program with your coach.'},{q:'How does online coaching work?',a:'The proposed coaching experience includes a training plan and guidance. Delivery and check-in details will be confirmed before launch.'},{q:'How do I pay for a program?',a:'This is a demo website. Online payments and enrollment are not active yet.'}],
//  demo:true
// };
// export const formatPrice=(price:number)=>new Intl.NumberFormat(influencer.locale,{style:'currency',currency:influencer.currency,maximumFractionDigits:0}).format(price);



export type Program = {
    id: string;
    title: string;
    duration: string;
    description: string;
    price: number;
    image: string;
    featured?: boolean;
};

export const influencer = {
    brandName: 'FitWithRohitBhatt',

    logo: {
        prefix: 'FitWith',
        name: 'RohitBhatt'
    },

    name: 'Rohit Bhatt',

    theme: {
        accent: '#c7fa42',
        ink: '#101110',
        paper: '#ffffff',
        panel: '#191b18'
    },

    seo: {
        description:
            'Explore online fitness coaching programs for fat loss, muscle building and personalized training.'
    },

    hero: {
        eyebrow: 'ONLINE FITNESS COACHING',

        headline: [
            'Build strength.',
            'Own your',
            'transformation.'
        ],

        intro:
            'Train with purpose, build sustainable habits and work toward a stronger version of yourself with online fitness coaching.',

        image:
            '/images/rohit hero.jpg'
    },

    biography:
        'Meet Rohit Bhatt. This is a preview of a personal fitness coaching platform designed around structured training, practical nutrition and sustainable progress. An approved coach biography will be added here.',

    philosophy:
        'Progress over perfection. Build a routine that fits your life, with clear goals and consistent effort.',

    aboutImage:
        '/images/rohit.jpg',

    currency: 'INR',

    locale: 'en-IN',

    socials: {
        instagram: '',
        youtube: '',
        whatsapp: ''
    },

    contact: {
        email: '',
        phone: ''
    },

    programs: [
        {
            id: 'fat-loss',
            title: 'Fat Loss Blueprint',
            duration: '8 weeks',
            description:
                'Structured workouts and sustainable nutrition habits to support your fat loss goals.',
            price: 1999,
            image:
                'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80&fit=crop&auto=format'
        },
        {
            id: 'muscle',
            title: 'Muscle Building',
            duration: '12 weeks',
            description:
                'Progressive resistance training and practical nutrition guidance for building strength.',
            price: 2999,
            image:
                'https://images.unsplash.com/photo-1534368270820-9de3d8053204?w=600&q=80&fit=crop&auto=format',
            featured: true
        },
        {
            id: 'personal',
            title: '1:1 Personal Coaching',
            duration: '4 weeks',
            description:
                'A personalized training plan, check-ins and guidance tailored to your routine.',
            price: 4999,
            image:
                'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80&fit=crop&auto=format'
        }
    ] as Program[],

    transformations: [
        {
            title: 'Transformation 01',
            before: '',
            after: ''
        },
        {
            title: 'Transformation 02',
            before: '',
            after: ''
        }
    ],

    testimonials: [
        {
            name: 'Client name pending',
            quote: 'Verified client feedback will appear here.',
            image: ''
        },
        {
            name: 'Client name pending',
            quote: 'Verified client feedback will appear here.',
            image: ''
        },
        {
            name: 'Client name pending',
            quote: 'Verified client feedback will appear here.',
            image: ''
        }
    ],

    benefits: [
        {
            icon: 'workout',
            title: 'Personalized workouts',
            description:
                'Structured training adapted to your goals and experience.'
        },
        {
            icon: 'nutrition',
            title: 'Nutrition guidance',
            description:
                'Practical habits that fit your everyday life.'
        },
        {
            icon: 'accountability',
            title: 'Accountability',
            description:
                'Stay consistent with a clear plan and regular check-ins.'
        },
        {
            icon: 'progress',
            title: 'Progress tracking',
            description:
                'Monitor your training and adjust as you improve.'
        }
    ],

    faqs: [
        {
            q: 'Do I need a gym membership?',
            a: 'Equipment requirements will depend on the selected program. Confirm your available equipment with the coach before enrolling.'
        },
        {
            q: 'Can beginners join?',
            a: 'Programs are intended to support different experience levels. Confirm the appropriate program with your coach.'
        },
        {
            q: 'How does online coaching work?',
            a: 'The proposed coaching experience includes a training plan and guidance. Delivery and check-in details will be confirmed before launch.'
        },
        {
            q: 'How do I pay for a program?',
            a: 'This is a demo website. Online payments and enrollment are not active yet.'
        }
    ],

    demo: true
};

export const formatPrice = (price: number) =>
    new Intl.NumberFormat(influencer.locale, {
        style: 'currency',
        currency: influencer.currency,
        maximumFractionDigits: 0
    }).format(price);
