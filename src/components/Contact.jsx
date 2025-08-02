import react from 'react';
import NavBar from './NavBar';

const Contact = () => {
    return (
        <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col items-center justify-center">
            <h1 className='text-3xl font-bold mb-6'>Contact Me</h1>
                <form className='w-full max-w-md space-y-4'>
                    <input
                        type='text'
                        placeholder='Your Full Name'
                        className='w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-purple-500'
                    />
                    <input  
                         type='email'
                        placeholder='name007@email.com'
                        className='w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-purple-500'
                    />
                    <textarea
                        rows="6"
                        placeholder="Your Message"
                        className='w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-purple-500'
                        />
                    <button
                        type="submit"
                        className='w-full py-2 bg-purple-600 hover:bg-purple-700 rounded font-semibold'
                    >
                        Send!
                    </button>
                </form>
            </div>
         );

    };

    export default Contact;