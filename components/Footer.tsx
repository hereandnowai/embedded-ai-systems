import React from 'react';
import { BlogIcon } from './icons/BlogIcon';
import { GithubIcon } from './icons/GithubIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { XIcon } from './icons/XIcon';
import { YoutubeIcon } from './icons/YoutubeIcon';


const socialMedia = {
    blog: "https://hereandnowai.com/blog",
    linkedin: "https://www.linkedin.com/company/hereandnowai/",
    instagram: "https://instagram.com/hereandnow_ai",
    github: "https://github.com/hereandnowai",
    x: "https://x.com/hereandnow_ai",
    youtube: "https://youtube.com/@hereandnow_ai"
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-surface mt-12 py-6">
      <div className="container mx-auto px-4 text-center text-brand-text-medium">
        <p className="font-semibold text-brand-primary mb-3">
            designed with passion for innovation
        </p>
        <div className="flex justify-center items-center space-x-6 mb-4">
            <a href={socialMedia.blog} target="_blank" rel="noopener noreferrer" aria-label="Blog" className="hover:text-brand-primary transition-colors"><BlogIcon className="w-6 h-6"/></a>
            <a href={socialMedia.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-brand-primary transition-colors"><LinkedInIcon className="w-6 h-6"/></a>
            <a href={socialMedia.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-brand-primary transition-colors"><InstagramIcon className="w-6 h-6"/></a>
            <a href={socialMedia.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-brand-primary transition-colors"><GithubIcon className="w-6 h-6"/></a>
            <a href={socialMedia.x} target="_blank" rel="noopener noreferrer" aria-label="X" className="hover:text-brand-primary transition-colors"><XIcon className="w-6 h-6"/></a>
            <a href={socialMedia.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-brand-primary transition-colors"><YoutubeIcon className="w-6 h-6"/></a>
        </div>
        <p className="text-sm text-brand-text-dark">
            &copy; {new Date().getFullYear()} HERE AND NOW AI. All Rights Reserved.
        </p>
        <p className="text-xs text-brand-text-dark mt-2">
            Designed and developed by Muni Chandra.
        </p>
      </div>
    </footer>
  );
};

export default Footer;