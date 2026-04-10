"use client"
import React, { memo } from 'react';
import { 
  PencilLine, Code2, BrainCircuit, Terminal, 
  ArrowRightCircle, Users, Award, Zap, Pin, 
  Instagram, Youtube, Linkedin 
} from 'lucide-react';

/** * DESIGN TOKENS & STYLES 
 * We use a global style tag to handle the non-standard wobbly radii 
 * and specific font pairings.
 */
const DesignSystemStyles = () => (
  <style jsx global>{`
    @import url('https://fonts.googleapis.com/css2?family=Kalam:wght@700&family=Patrick+Hand&display=swap');

    :root {
      --paper: #fdfbf7;
      --pencil: #2d2d2d;
      --accent-red: #ff4d4d;
      --post-it: #fff9c4;
      --pen-blue: #2d5da1;
      --muted: #e5e0d8;
    }

    body {
      background-color: var(--paper);
      background-image: radial-gradient(var(--muted) 1px, transparent 1px);
      background-size: 24px 24px;
      color: var(--pencil);
      font-family: 'Patrick Hand', cursive;
    }

    h1, h2, h3, .heading-font {
      font-family: 'Kalam', cursive;
      font-weight: 700;
    }

    .wobbly-border {
      border: 3px solid var(--pencil);
      border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
    }

    .wobbly-sm {
      border: 2px solid var(--pencil);
      border-radius: 120px 20px 100px 25px / 25px 110px 20px 115px;
    }

    .hard-shadow {
      box-shadow: 6px 6px 0px 0px var(--pencil);
    }

    .hard-shadow-btn {
      box-shadow: 4px 4px 0px 0px var(--pencil);
      transition: all 0.1s ease;
    }

    .hard-shadow-btn:hover {
      transform: translate(2px, 2px);
      box-shadow: 2px 2px 0px 0px var(--pencil);
    }

    .hard-shadow-btn:active {
      transform: translate(4px, 4px);
      box-shadow: 0px 0px 0px 0px var(--pencil);
    }

    .tape-strip {
      position: absolute;
      top: -14px;
      left: 50%;
      transform: translateX(-50%) rotate(-2deg);
      width: 100px;
      height: 28px;
      background: rgba(45, 45, 45, 0.08);
      border: 1px dashed rgba(45, 45, 45, 0.2);
      z-index: 10;
    }

    .scribble-underline {
      position: relative;
      white-space: nowrap;
    }

    .scribble-underline::after {
      content: "";
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 100%;
      height: 8px;
      background: url("data:image/svg+xml,%3Csvg width='100' height='10' viewBox='0 0 100 10' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 8C20 4 60 2 98 6' stroke='%23ff4d4d' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E");
      background-size: 100% 100%;
    }
  `}</style>
);

/** COMPONENTS **/

const Nav = () => (
  <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-[#fdfbf7]/90 backdrop-blur-md border-b-2 border-dashed border-[#2d2d2d]">
    <div className="heading-font text-3xl tracking-tight flex items-center gap-2">
      <PencilLine className="text-[#ff4d4d]" />
      Core<span className="text-[#ff4d4d]">2</span>Web
    </div>
    <div className="hidden md:flex gap-10 text-xl font-medium">
      <a href="#courses" className="hover:text-[#ff4d4d] transition-colors">Courses</a>
      <a href="#logic" className="hover:text-[#ff4d4d] transition-colors">Logic Building</a>
      <a href="#success" className="hover:text-[#ff4d4d] transition-colors">Success Stories</a>
    </div>
    <button className="wobbly-sm bg-white px-6 py-1 text-xl font-bold hard-shadow-btn">
      Login
    </button>
  </nav>
);

const CourseCard = memo(({ title, sub, price, color, isFeatured }) => (
  <div className={`relative p-8 wobbly-border hard-shadow transition-all hover:-rotate-1 cursor-pointer group ${isFeatured ? 'bg-[#fff9c4] scale-105 z-10' : 'bg-white'}`}>
    {!isFeatured && <div className="tape-strip" />}
    {isFeatured && (
      <div className="absolute -top-4 -right-4 bg-[#ff4d4d] text-white px-4 py-1 rotate-6 heading-font text-lg z-20">
        Best Seller
      </div>
    )}
    <div className={`w-14 h-14 mb-6 wobbly-sm flex items-center justify-center`} style={{ backgroundColor: color }}>
      <Code2 className={isFeatured ? 'text-[#2d2d2d]' : 'text-[#2d5da1]'} />
    </div>
    <h3 className="text-3xl mb-2">{title}</h3>
    <p className="text-xl opacity-70 mb-6 italic">{sub}</p>
    <div className="flex justify-between items-center pt-6 border-t-2 border-dashed border-black/10">
      <span className="text-3xl font-bold">₹{price}</span>
      <ArrowRightCircle className="text-[#ff4d4d] group-hover:translate-x-2 transition-transform" />
    </div>
  </div>
));

export default function Core2WebPortfolio() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <DesignSystemStyles />
      <Nav />

      {/* HERO SECTION */}
      <section className="pt-40 pb-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="absolute -top-16 -left-12 text-[#ff4d4d] opacity-20 rotate-12 hidden md:block">
            <Zap size={140} strokeWidth={1} />
          </div>
          <h1 className="text-6xl md:text-8xl leading-[0.9] mb-6">
            Know the Code, <br/> 
            <span className="text-[#2d5da1] scribble-underline italic">Till the Core.</span>
          </h1>
          <p className="text-2xl md:text-3xl mb-10 leading-relaxed max-w-xl">
            Join 40k+ engineers mastering Java and DSA through Shashi Sir's 
            legendary <span className="bg-[#fff9c4] px-2">Logic-Building</span> methodology.
          </p>
          <div className="flex flex-wrap gap-6">
            <button className="wobbly-border bg-[#ff4d4d] text-white px-10 py-4 text-2xl hard-shadow-btn font-bold">
              Enroll Now
            </button>
            <div className="flex items-center gap-3 text-xl font-medium">
              <Users className="text-[#2d5da1]" /> 40k+ Students Trained
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="wobbly-border bg-white p-3 hard-shadow rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="bg-slate-100 aspect-video flex flex-col items-center justify-center border-2 border-dashed border-slate-300">
              <Terminal size={48} className="text-slate-300 mb-2" />
              <p className="text-slate-400 italic">"Drawing the Memory Diagram..."</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 bg-[#fff9c4] wobbly-sm p-4 rotate-[-4deg] hard-shadow hidden md:block">
            <p className="font-bold flex items-center gap-2">
              <Award className="text-[#2d5da1]" /> 90% Placement Ratio
            </p>
          </div>
        </div>
      </section>

      {/* COURSE GRID */}
      <section id="courses" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full opacity-10 hidden md:block">
            <BrainCircuit size={120} />
          </div>
          <h2 className="text-5xl md:text-6xl mb-4">Pick Your Path</h2>
          <p className="text-2xl opacity-60 italic">"Consistency is the only shortcut."</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <CourseCard 
            title="Java Professional" 
            sub="Foundations to Advanced" 
            price="5,000" 
            color="#e3f2fd"
          />
          <CourseCard 
            title="DSA & Logic" 
            sub="Competitive Programming" 
            price="4,500" 
            color="#white"
            isFeatured={true}
          />
          <CourseCard 
            title="OS & Networking" 
            sub="System Fundamentals" 
            price="3,500" 
            color="#e8f5e9"
          />
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-[#2d2d2d] text-[#fdfbf7] wobbly-border p-12 text-center hard-shadow relative">
          <div className="absolute top-4 left-4 text-[#fff9c4] opacity-40"><Pin size={32} rotate={-45} /></div>
          <h2 className="text-5xl heading-font mb-6">Start Your Journey Today</h2>
          <p className="text-2xl mb-10 opacity-80 max-w-2xl mx-auto">
            Whether you are a beginner or looking to crack product-based companies, 
            Core2Web is your lab for innovation.
          </p>
          <button className="bg-[#ff4d4d] text-white px-12 py-5 text-2xl wobbly-sm hard-shadow-btn font-bold">
            Book a Free Demo
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 px-6 text-center border-t-2 border-dashed border-[#2d2d2d]">
        <div className="heading-font text-4xl mb-6">Core2Web</div>
        <div className="flex justify-center gap-8 mb-10">
          <a href="#" className="p-3 wobbly-sm hover:bg-[#fff9c4] transition-colors"><Instagram /></a>
          <a href="#" className="p-3 wobbly-sm hover:bg-[#fff9c4] transition-colors"><Youtube /></a>
          <a href="#" className="p-3 wobbly-sm hover:bg-[#fff9c4] transition-colors"><Linkedin /></a>
        </div>
        <p className="text-lg opacity-50">© 2026 Core2Web Technologies. Pune, Maharashtra.</p>
      </footer>
    </main>
  );
}