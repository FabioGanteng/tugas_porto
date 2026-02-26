'use client';

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {Mail, Instagram,Folder } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";


/* --- types --- */
type Home = {
  id?: number;
  name?: string;
  description?: string;
  profile_image?: string;
};
type About = { id?: number; about_text?: string; };
type Skill = { id: number; skill_name: string; };
type Project = { id: number; project_image?: string; title?: string; description?: string; };
type Contacts = { id?: number; whatsapp?: string; instagram?: string; email?: string; };

export default function Portfolio() {

  const [showProjectsModal, setShowProjectsModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
   const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [home, setHome] = useState<Home | null>(null);
  const [about, setAbout] = useState<About | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [contacts, setContacts] = useState<Contacts | null>(null);


useEffect(() => {
  async function fetchAll() {
    try {
      const [homeRes, aboutRes, skillsRes, projectsRes, contactsRes] = await Promise.all([
        fetch("/api/home"),
        fetch("/api/about"),
        fetch("/api/skills"),
        fetch("/api/projects"),
        fetch("/api/contacts"),
      ]);

      if (homeRes.ok) setHome(await homeRes.json());
      if (aboutRes.ok) setAbout(await aboutRes.json());
      if (skillsRes.ok) setSkills(await skillsRes.json() || []);
      if (projectsRes.ok) {
        const data = await projectsRes.json();
        console.log("Projects fetched:", data);
        setProjects(data || []);
      }
      if (contactsRes.ok) {
        const data = await contactsRes.json();
        console.log("Contacts fetched:", data);
        setContacts(data);
      }
    } catch (err) {
      console.error("fetchAll error:", err);
    }
  }
  fetchAll();
}, []);


  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 text-gray-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <svg className="absolute -left-96 -top-40 opacity-10 blur-3xl" width="800" height="800" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="grad1" x1="0" x2="1"><stop offset="0" stopColor="#06b6d4"/><stop offset="1" stopColor="#7c3aed"/></linearGradient></defs>
          <circle cx="300" cy="300" r="220" fill="url(#grad1)" />
        </svg>
        <svg className="absolute right-[-200px] bottom-[-180px] opacity-5 blur-2xl" width="700" height="700" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="grad2" x1="0" x2="1"><stop offset="0" stopColor="#7c3aed"/><stop offset="1" stopColor="#06b6d4"/></linearGradient></defs>
          <rect x="50" y="50" width="500" height="500" rx="120" fill="url(#grad2)" />
        </svg>
      </div>
    {/* Navbar */}
 <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 bg-white/80 backdrop-blur-xl shadow-lg border border-gray-200 rounded-full px-8 py-3 max-w-4xl">
  <div className="flex items-center justify-between">

    {/* Menu navigasi */}
    <ul className="hidden md:flex gap-8 font-medium text-sm">
      {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
        <li key={item}>
          <a
            href={`#${item.toLowerCase()}`}
            className="relative px-2 py-1 transition-colors duration-200 hover:text-cyan-500 text-gray-700"
          >
            {item}
          </a>
        </li>
      ))}
    </ul>

    {/* Dark Mode + Login */}
    <div className="flex items-center gap-3">
 
      <a
        href="/login"
        className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-violet-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition text-sm"
      >
        Login
      </a>
    </div>
  </div>
</nav>


    {/* Hero */}
<section className="relative min-h-[72vh] pt-20 flex flex-col md:flex-row justify-center items-center px-6 md:px-20 gap-8" id="home">
  <div className="relative z-20 text-left max-w-xl w-full md:w-1/2">
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight text-gray-900"
    >
      {home?.name ?? "Aldrin"}
    </motion.h2>
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="text-lg md:text-xl text-gray-600 mb-6 leading-relaxed"
    >
      {home?.description ?? "Crafting futuristic experiences with elegant code..."}
    </motion.p>
    <motion.div className="flex gap-4 mt-8 flex-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
      <a href="#projects" className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-violet-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition">View My Work</a>
      <a href="#contact" className="px-6 py-3 border-2 border-cyan-400 text-cyan-600 font-semibold rounded-lg hover:bg-cyan-50 transition">Contact Me</a>
    </motion.div>
  </div>

  {/* Foto profile */}
  <motion.div
    initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
    animate={{ opacity: 1, scale: 1, rotate: 0 }}
    transition={{ delay: 0.25, duration: 0.7 }}
    className="relative z-20 cursor-pointer w-full md:w-1/2 flex justify-center md:justify-end"
  >
    <div 
      onClick={() => setShowImageModal(true)}
      className="w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-2xl overflow-hidden border-2 border-gray-200 shadow-xl bg-white p-1 hover:shadow-lg transition"
      role="button"
      aria-label="Open profile image"
    >
      <img
        src={home?.profile_image ?? "https://avatars.githubusercontent.com/u/9919"}
        alt="Profile"
        className="w-full h-full object-cover rounded-md hover:scale-105 transition duration-300"
      />
    </div>
    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full blur-3xl opacity-30 hidden md:block"></div>
  </motion.div>

  {/* Image Modal (Instagram-like, not fullscreen) */}
  {showImageModal && (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onClick={() => { setShowImageModal(false); setSelectedProject(null); }}>
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-[90vw] sm:max-w-md md:max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={selectedProject?.project_image ?? home?.profile_image ?? "https://avatars.githubusercontent.com/u/9919"}
          alt={selectedProject?.title ?? "Profile"}
          className="w-full h-auto max-h-[80vh] rounded-2xl shadow-2xl border border-gray-100"
        />
        {selectedProject && (
          <div className="mt-3 text-left bg-white/60 backdrop-blur-sm p-3 rounded-md">
            <h4 className="font-semibold text-gray-900">{selectedProject.title}</h4>
            {selectedProject.description && <p className="text-sm text-gray-700 mt-1">{selectedProject.description}</p>}
          </div>
        )}
        <button
          onClick={() => { setShowImageModal(false); setSelectedProject(null); }}
          className="absolute -top-3 -right-3 w-9 h-9 bg-white text-gray-800 rounded-full flex items-center justify-center shadow-md"
          aria-label="Close image"
        >
          ×
        </button>
      </motion.div>
    </div>
  )}
</section>

      {/* About */}
      <section className="py-20" id="about">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">About Me</motion.h3>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="p-8 rounded-2xl bg-white border border-gray-200 shadow-md">
            <p className="text-gray-700 leading-relaxed text-lg">{about?.about_text ?? "Passionate developer creating modern experiences..."}</p>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20" id="skills">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">Skills</motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {skills.length > 0 ? skills.map(s => (
              <motion.div key={s.id} whileHover={{ scale: 1.05, y: -5 }} className="p-6 rounded-xl bg-white border border-gray-200 shadow-md hover:shadow-lg hover:border-cyan-300 transition">
                <p className="font-semibold text-gray-900">{s.skill_name}</p>
              </motion.div>
            )) : <p className="col-span-full text-gray-400">No skills yet.</p>}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">Projects</motion.h3>
          <motion.button
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowProjectsModal(true)}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-white font-semibold shadow-lg transition"
          >
            <Folder className="w-6 h-6" />
            Open Projects Folder ({projects.length})
          </motion.button>
          
          {/* Projects Modal */}
          {showProjectsModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">All Projects</h3>
                  <motion.button whileHover={{ rotate: 90 }} onClick={() => setShowProjectsModal(false)} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition text-xl text-gray-900">×</motion.button>
                </div>
                <div className="overflow-y-auto flex-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 pr-2">
                    {projects.length === 0 ? (
                      <div className="col-span-full text-gray-400 py-8">No projects yet.</div>
                    ) : projects.map((p, idx) => (
                      <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="group">
                          <div
                            role="button"
                            aria-label={`Open project ${p.title}`}
                            onClick={() => { setSelectedProject(p); setShowImageModal(true); }}
                            className="relative rounded-lg overflow-hidden border border-gray-200 hover:border-red-400 transition cursor-pointer"
                          >
                            <img src={p.project_image ?? "/placeholder.png"} alt={p.title} className="w-full h-32 object-cover group-hover:scale-110 transition" />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-3">
                              <p className="text-sm font-semibold text-white truncate">{p.title}</p>
                              <p className="text-xs text-gray-100 line-clamp-2">{p.description}</p>
                            </div>
                          </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">Let's Connect</motion.h3>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            {contacts?.whatsapp && (
              <motion.a
                href={`https://wa.me/${contacts.whatsapp}`}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-6 rounded-xl bg-white border border-gray-200 shadow-md hover:shadow-lg hover:border-green-400 transition"
              >
                <FaWhatsapp className="mx-auto mb-3 text-green-500 text-3xl" />
                <h4 className="font-semibold text-gray-900">WhatsApp</h4>
                <p className="text-gray-600 text-sm mt-1">{contacts.whatsapp}</p>
              </motion.a>
            )}
            {contacts?.email && (
              <motion.a
                href={`mailto:${contacts.email}`}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-6 rounded-xl bg-white border border-gray-200 shadow-md hover:shadow-lg hover:border-cyan-400 transition"
              >
                <Mail className="mx-auto mb-3 text-cyan-500 text-3xl" />
                <h4 className="font-semibold text-gray-900">Email</h4>
                <p className="text-gray-600 text-sm mt-1">{contacts.email}</p>
              </motion.a>
            )}
            {contacts?.instagram && (
              <motion.a
                href={`https://instagram.com/${contacts.instagram}`}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-6 rounded-xl bg-white border border-gray-200 shadow-md hover:shadow-lg hover:border-pink-400 transition"
              >
                <Instagram className="mx-auto mb-3 text-pink-500 text-3xl" />
                <h4 className="font-semibold text-gray-900">Instagram</h4>
                <p className="text-gray-600 text-sm mt-1">@{contacts.instagram}</p>
              </motion.a>
            )}
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-gray-500 border-t border-gray-200">© {new Date().getFullYear()} {home?.name ?? "Portfolio"}. Crafted with modern futuristic vibes.</footer>
    </div>
  );
}
