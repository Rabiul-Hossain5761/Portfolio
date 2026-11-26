import ContactInfo from '@/components/contact/ContactInfo';
import ContactForm from '@/components/contact/Form';
import React from 'react';

const page = () => {
    return (
        <div className='container mx-auto py-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2'>
            <div className='text-center'>
                <ContactInfo/>
            </div>
            <div>
                <ContactForm/>
            </div>
        </div>
    );
};

export default page;