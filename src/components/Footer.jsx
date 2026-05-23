import React from 'react';

const Footer = () => (
    <footer className="bg-primary text-on-primary w-full py-12 px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-gutter border-t border-tertiary">
        <div className="font-display-lg text-headline-md text-on-primary mb-4 md:mb-0">
            Baekseok University Platform
        </div>
        <div className="flex gap-6 font-label-md text-label-md text-body-md">
            <a className="text-on-primary/80 font-normal hover:text-tertiary-fixed transition-colors" href="#">Privacy Policy</a>
            <a className="text-on-primary/80 font-normal hover:text-tertiary-fixed transition-colors" href="#">Terms of Service</a>
            <a className="text-on-primary/80 font-normal hover:text-tertiary-fixed transition-colors" href="#">Campus Map</a>
            <a className="text-on-primary/80 font-normal hover:text-tertiary-fixed transition-colors" href="#">Contact Support</a>
        </div>
        <div className="text-sm text-on-primary/60 mt-4 md:mt-0 font-body-md">
            © 2024 Baekseok University Platform. All rights reserved.
        </div>
    </footer>
);

export default Footer;
