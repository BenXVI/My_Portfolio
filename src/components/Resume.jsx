import React from 'react'
import NavBar from './NavBar';
const Resume = () => {
    return (
        <div className='min-h-screen bg-gray-800 text-white p-6'>
            <h1 className='text-3xl font-bold mb-6 text-center'>My Resume</h1>
            
            <div className='max-w-4xl mx-auto space-y-8'>
                <section>
                    <h2 className='text-xl font-semibold mb-2'>Benedict Udemeh</h2>
                        <p className='text-gray-400'>Motivated and detail-oriented Software Engineering Student with foundational
experience in front-end development and general-purpose programming.
Eager to apply technical knowledge and problem-solving skills in a real-world
software development environment. Quick learner with a collaborative spirit
and strong passion for building impactful, user-centered solutions.</p>
                </section>



                <section>  
                    <h2 className="text-2xl font-semibold mb-2">Experience</h2>
                    <ul className='list-disc list-inside space-y-1 text-gray-300'>
                        <li className='text-2xl'>Administrative Assistant, Nobelova Gradani Psychoeducational Services Lagos, June 2023 - September 2023</li>  
                        <li>Proofread and edited monthly psychoeducational tutor reports to ensure clarity, accuracy, and consistency</li>
                        <li>Assisted in conducting screenings in schools, supporting the assessment and documentation process.</li>


                        <li className='text-2xl'>Sales Assistant - Phurah Café(Food Truck & Cafe) - Lagos</li>
                        <li>Managed food, pastries, snacks, and beverage sales at the café's foodtruck, engaging with diverse customers and strengthening interpersonal and customer service skills.</li>
                        <li>Monitored and recorded inventory levels of supplies and goods, ensuring stock accuracy</li>
                        <li>Created and managed supply budgets for market purchases, balancing quality and cost</li>
                                          
                    
                    </ul>

                    <h2 className='text-xl font-semibold mb-2'>Education</h2>
                        <ul className='list-disc list-inside space-y-1 text-gray-300'>
                            <li>B.Sc. in Software Engineering - Augustine University, Ilara-Epe</li>
                            <li>Current CGPA: 4.81/5.00</li>
                            <li>Vice Chancellor's Honours List 2023/2024 Academic Session</li>
                            <li>Leadership Roles: Deputy Welfare Representative, Student Representative Council, 2024/2025 | Assistant Director of Socials, Faculty of Science Students Association, 2024/2025</li>
                        </ul>
                </section>

                <section>
                    <h2 className='text-xl font-semibold mb-2'>Skills</h2>
                    <p className='text-gray-300'>HTML/CSS, Python, Git/Github</p>
                    <h2 className='text-xl font-semibold mb-2'>Familiar with:</h2>
                    <p className='text-gray-300'>Javascript, React.js, TailwindCSS(Beginner Level) </p>
                </section>


                <div className="text-center">
                 <a 
                    href="/BENEDICT UDEMEH CV 2.pdf"
                    className='inline-block mt-4 px-6 py-2 bg-blue-800 hover:bg-blue'
                    download>Download My Resume</a>

                </div>

                    
            </div>
        </div>
    );
};

export default Resume;