export const menu = [
    {
        label: 'Home',
        url: 'home'
    },
    {
        label: 'About Me',
        url: 'about'
    },
    {
        label: 'Portfolio',
        url: 'portfolio'
    },
    {
        label: 'Skills',
        url: 'skills'
    },
    {
        label: 'Testimonial',
        url: 'testimonial'
    },
    {
        label: 'Contacts',
        url: 'contacts'
    }
]

export const skills = [
     {
        title: 'Frontend',
        description: "Lorem ipsum dolore",
        list: [
            "HTML5", "CSS3", "JavaScript", "Framer Motion", "React", "Tailwind CSS", "Redux Toolkit"
        ]
    },
     {
        title: 'Backend',
        description: "Lorem ipsum dolore",
        list:[
            "Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs"
        ]
    },
     {
        title: 'Tools',
        description: "Lorem ipsum dolore",
        list:[
            "Git", "GitHub", "VS Code", "Postman", "Figma", "Vercel"
        ]
    },
    {
        title: 'Deployment',
        description: "Lorem ipsum dolore",
        list:[
            "GitHub", "Vercel", "cPanel", "Netlify", 
        ]
    }
];


export const projects = [
    {
        image: "img/project4.png",
        type: "Job App",
        title: "KaziFiti",
        description:"A full-stack job app with job listings, saved jobs, job categories, filter through jobs, job application, blogs and user authentication and authorization ",
        tools:['React', 'Tailwind CSS', 'Node JS','MongoDB', 'Typescript']
    },
    {
        image: "img/project5.png",
        type: "Admin Dashboard",
        title: "KaziFiti",
        description:"A fullstack job portal with user authentication, RBAC, user, employer and admin roles, job listings, job application, review job applications blogs and payments through mpesa.",
        tools:['React', 'Tailwind CSS', 'Tanstack Query', 'Express', 'Typescript', 'Node js', 'PostgreSQL']
    },
    {
        image: "img/portfolio3.png",
        type: "Portfolio",
        title: "Ambush.dev",
        description:"A responsive portfolio website showcasings my skills, projects I have built and my edcation background.",
        tools:['React', 'Tailwind CSS', 'Framer Motion']
    }
];


export const testimonies = [
    {
        rating: 5,
        description: '"Working with Warren was a fantastic experience. He transformed our ideas into a fast, responsive website with a modern design. Communication was excellent throughout the project, and the final product exceeded our expectations."',
        name: "Sarah Mitchell",
        title: "Founder, BrightWave Digital", 
        profile: "img/avatar1.jpg"
    },
    {
        rating: 5,
        description: '"Warren delivered a clean, professional website that perfectly represents our brand. His attention to detail, problem-solving skills, and ability to meet deadlines made the entire process smooth and stress-free."',
        name: "David Richards",
        title: "Operations Manager, Gates Solutions", 
        profile: "img/avatar2.jpg"
    },
     {
        rating: 5,
        description: `"From the initial concept to deployment, Warren demonstrated exceptional technical expertise and creativity. The website performs flawlessly across devices, and we've received countless compliments from our clients."`,
        name: "Aisha Juma",
        title: "Marketing Director, Nova Creative", 
        profile: "img/avatar4.jpg"
    },
    {
        rating: 5,
        description: '"I highly recommend Warren to anyone looking for a reliable full stack developer. He built a beautiful, user-friendly website with excellent performance and intuitive navigation.."',
        name: "Michael Owens",
        title: "Business Owner, NextGen Solutions", 
        profile: "img/avatar3.jpg"
    }
]