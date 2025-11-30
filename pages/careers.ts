export interface JobPosition {
  id: string;
  title:string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  offer: string[];
}

export const JOB_POSITIONS: JobPosition[] = [
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    location: 'Remote (India)',
    type: 'Full-time',
    summary: 'We are looking for a creative Graphic Designer to produce high-quality visual content. You will work on a variety of products, including websites, product illustrations, and brand campaigns.',
    responsibilities: ['Conceptualizing visuals based on requirements', 'Creating images and layouts by hand or using design software', 'Working with copywriters and creative director to produce final design'],
    requirements: ['Proven graphic designing experience', 'A strong portfolio of illustrations or other graphics', 'Familiarity with design software and technologies (such as InDesign, Illustrator, Dreamweaver, Photoshop)', 'A keen eye for aesthetics and details'],
    offer: ['Competitive salary and benefits', 'A creative and collaborative work environment', 'Opportunity to work on a diverse range of projects'],
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    location: 'Bangalore, India',
    type: 'Full-time',
    summary: 'Join our team to build and maintain modern, responsive, and performant web applications using React and TypeScript. You will collaborate with product designers and backend engineers to create a seamless user experience.',
    responsibilities: ['Developing new user-facing features using React.js', 'Building reusable components and front-end libraries for future use', 'Optimizing components for maximum performance across a vast array of web-capable devices and browsers'],
    requirements: ['3+ years of experience with React and TypeScript', 'Deep understanding of HTML, CSS, and modern JavaScript (ES6+)', 'Experience with state management libraries like Redux or Zustand', 'Familiarity with RESTful APIs and modern authorization mechanisms'],
    offer: ['Work with a modern tech stack', 'Flexible work hours', 'Health insurance and wellness benefits'],
  },
  {
    id: 'backend-developer',
    title: 'Backend Developer',
    location: 'Bangalore, India',
    type: 'Full-time',
    summary: 'You will be responsible for designing, developing, and maintaining our server-side logic, APIs, and integrations. You will work with Node.js, Python, and various database technologies to power our AI tools.',
    responsibilities: ['Design and implement scalable and secure server-side applications', 'Develop and manage well-functioning databases and APIs', 'Collaborate with front-end developers to integrate user-facing elements with server-side logic'],
    requirements: ['Strong proficiency with Node.js or Python', 'Experience with Express, Django, or a similar framework', 'Knowledge of SQL and NoSQL databases (e.g., PostgreSQL, MongoDB)', 'Experience designing and building RESTful APIs'],
    offer: ['Opportunity to work on cutting-edge AI integrations', 'Generous professional development budget', 'Team retreats and social events'],
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    location: 'Remote (India)',
    type: 'Full-time',
    summary: 'As a Full Stack Developer, you will work on both the frontend and backend of our applications. This role requires versatility and a passion for building features from concept to deployment.',
    responsibilities: ['Developing both front-end and back-end architecture', 'Designing and developing APIs', 'Seeing through a project from conception to finished product'],
    requirements: ['Experience in both frontend (React/TypeScript) and backend (Node.js/Python) development', 'Strong understanding of the full web technology stack', 'Experience with cloud services (AWS, GCP, or Azure)', 'Excellent problem-solving skills'],
    offer: ['Fully remote work option', 'Stock options in a fast-growing startup', 'A high degree of autonomy and impact'],
  },
  {
    id: 'video-editor',
    title: 'Video Editor',
    location: 'Remote',
    type: 'Contract',
    summary: 'Create compelling video content for our marketing campaigns, tutorials, and social media channels. You will be responsible for editing, color grading, and adding motion graphics to produce high-quality videos.',
    responsibilities: ['Manipulating and editing film pieces in a way that is invisible to the audience', 'Inputting music, dialogues, graphics and effects', 'Creating rough and final cuts'],
    requirements: ['Proven work experience as a Video Editor', 'Solid experience with digital technology and editing software packages (e.g., Adobe Premiere Pro, After Effects, Final Cut Pro)', 'Creative mind and storytelling skills'],
    offer: ['Flexible contract-based work', 'Opportunity to shape the visual brand of our company', 'Work with a creative and passionate marketing team'],
  },
  {
    id: 'digital-marketer',
    title: 'Digital Marketer',
    location: 'Bangalore, India',
    type: 'Full-time',
    summary: 'We are looking for a Digital Marketer to develop, implement, track, and optimize our digital marketing campaigns across all digital channels. You will be responsible for SEO/SEM, social media, and content marketing.',
    responsibilities: ['Plan and execute all digital marketing, including SEO/SEM, marketing database, email, social media and display advertising campaigns', 'Measure and report performance of all digital marketing campaigns', 'Identify trends and insights, and optimize spend and performance based on the insights'],
    requirements: ['Proven working experience in digital marketing', 'Demonstrable experience leading and managing SEO/SEM, marketing database, email, social media and/or display advertising campaigns', 'Solid knowledge of website analytics tools (e.g., Google Analytics)'],
    offer: ['A key role in the growth of the company', 'Data-driven and creative environment', 'Competitive compensation package'],
  },
];