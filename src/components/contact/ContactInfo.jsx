import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const ContactInfo = () => {
    return (
        <div className="space-y-6 p-10">
            <h1 className="text-4xl font-bold text-center">contact.</h1>
            <p className="text-center">Get in touch with me via social media or send me an email.</p>
            <div className="space-y-6 text-center grid grid-cols-1 lg:grid-cols-2">
                <h1 className="flex items-center justify-center gap-2 text-3xl font-bold">
                    <FaTwitter/>
                    Twitter
                </h1>
                <h1 className="flex items-center justify-center gap-2 text-3xl font-bold text-[#1877F2]">
                    <FaFacebook/>
                    Facebook
                </h1>
                <h1 className="flex items-center justify-center gap-2 text-3xl font-bold text-[#0A66C2]">
                    <FaLinkedin/>
                    Linkedin
                </h1>
                <h1 className="flex items-center justify-center gap-2 text-3xl font-bold text-[#E4405F]">
                    <FaInstagram/>
                    Instagram
                </h1>
            </div>
        </div>
    );
};

export default ContactInfo;