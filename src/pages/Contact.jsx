import React from 'react';
import { profileData } from '../data';
import { Mail, Github, Linkedin, GraduationCap } from 'lucide-react';

export default function Contact() {
  return (
    <div className="py-12 px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Get In Touch</h1>

        <div className="bg-gray-800 rounded-2xl shadow-lg p-8">
          <p className="text-lg text-gray-400 mb-8">
            I'm always interested in hearing about new opportunities, collaborations, or just having a chat about AI/ML and healthcare technology.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Mail className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Email</h3>
                <a
                  href={`mailto:${profileData.email}`}
                  className="text-blue-400 hover:underline"
                >
                  {profileData.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <Github className="text-gray-900" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-white">GitHub</h3>
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  @dharaneesh71
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <Linkedin className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-white">LinkedIn</h3>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  View Profile
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Google Scholar</h3>
                <a
                  href={profileData.socials.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  View Publications
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-700">
            <a
              href={`mailto:${profileData.email}`}
              className="w-full block text-center px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
            >
              Send me an email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}