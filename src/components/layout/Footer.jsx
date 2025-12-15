import React from "react";
import { Github, Linkedin, GraduationCap, Mail } from "lucide-react";
// CHANGE THIS LINE: Go up two levels to find data.js
import { profileData } from "../../data"; 

export default function Footer() {
  return (
    <footer className="py-6 px-4 sm:px-6 lg:px-8 bg-gray-900/50 backdrop-blur-md border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Copyright Text */}
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} {profileData.name}. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-6 pr-20 md:pr-24"> 
          
          <a 
            href={profileData.socials.github} 
            target="_blank" 
            rel="noreferrer" 
            className="text-gray-400 hover:text-white transition-colors"
          >
            <Github size={20} />
          </a>

          <a 
            href={profileData.socials.linkedin} 
            target="_blank" 
            rel="noreferrer" 
            className="text-gray-400 hover:text-white transition-colors"
          >
            <Linkedin size={20} />
          </a>

          <a 
            href={profileData.socials.scholar} 
            target="_blank" 
            rel="noreferrer" 
            className="text-gray-400 hover:text-white transition-colors"
          >
            <GraduationCap size={20} />
          </a>

          <a 
            href={`mailto:${profileData.email || 'your.email@example.com'}`} 
            className="text-gray-400 hover:text-white transition-colors"
          >
            <Mail size={20} />
          </a>
          
        </div>
      </div>
    </footer>
  );
}