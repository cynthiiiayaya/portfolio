import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-36 pb-20 md:pt-44 md:pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif text-[2.125rem] md:text-5xl lg:text-[3.25rem] font-normal leading-[1.25] md:leading-[1.3] text-warmGray-800 mb-8">
            I spent three jobs designing flows end to end. Then the systems underneath.{' '}
            <em className="italic text-warmOrange-700">Then I automated my workflow.</em>
          </h1>
          <p className="text-warmGray-600 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl [text-wrap:pretty]">
            A creative problem solver who loves to craft real life hacks through design and&nbsp;AI.
          </p>
          <a 
            href="#ux-projects" 
            className="inline-flex items-center px-6 py-3 bg-warmOrange-600 text-white rounded-md hover:bg-warmOrange-700 transition-colors"
          >
            View My Work <ArrowRight size={18} className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;