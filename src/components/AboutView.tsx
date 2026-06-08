import { Award, Compass, HeartHandshake, Milestone, Lightbulb, Users } from "lucide-react";

export default function AboutView() {
  const coreValues = [
    {
      title: "Academic Excellence",
      desc: "Nurturing scholastic rigor across partner colleges through continuous curriculum upgrades.",
      icon: Award,
    },
    {
      title: "Student Development",
      desc: "Providing strong cognitive, physical, physical-sports, and emotional guidance tools.",
      icon: Users,
    },
    {
      title: "Innovation Era",
      desc: "Funding robotics labs, AWS cloud sandbox sandpits, and digital linguistics tools.",
      icon: Lightbulb,
    },
    {
      title: "Lifelong Learning",
      desc: "Inspiring alumni networks to research and adapt continuously with global industries.",
      icon: Compass,
    },
  ];

  const milestones = [
    {
      year: "2015",
      title: "Institutional Establishment",
      desc: "UNAI Academy is founded with a core focus on linking primary school standard foundations to top-tier university degree pathways seamlessly.",
    },
    {
      year: "2018",
      title: "Regional Expansion",
      desc: "Recognized as a premier academic alliance. Established partnership bridges connecting 15 modern secondary schools and 8 business colleges.",
    },
    {
      year: "2021",
      title: "Global Partner Summits",
      desc: "Opened advanced digital laboratories, joint dual-academic curriculum models, and direct exchange paths with International universities.",
    },
    {
      year: "2026",
      title: "10K+ Enrolled Milestone",
      desc: "Empowering over ten thousand active school & college students, marking over 95% placement rates and state-of-the-art STEM innovations.",
    },
  ];

  return (
    <div id="about-us-view" className="space-y-4">
      
      {/* About Hero Banner */}
      <section
        id="about-hero"
        className="relative py-24 md:py-32 bg-slate-900 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
          <img
            src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop"
            alt="Colleges study lounge library"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-950 mix-blend-multiply" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left space-y-4">
          <span className="text-[10px] bg-blue-500/30 text-blue-300 font-bold tracking-widest font-mono uppercase px-3 py-1 rounded-full border border-blue-500/20">
            Alliance Heritage
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight font-heading">
            About UNAI Academy
          </h1>
          <p className="text-gray-300 max-w-2xl text-base font-light leading-relaxed">
            Nurturing knowledge, inspiring innovation, and building future-ready students through a unified ecosystem scaling foundational to higher academia.
          </p>
        </div>
      </section>

      {/* Corporate description & core manifesto */}
      <section id="about-manifesto" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Story text */}
            <div className="text-left space-y-6">
              <span className="text-xs font-bold tracking-widest text-blue-600 uppercase font-mono">
                The Academic Alliance
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 leading-none">
                Connecting education standards from root to career.
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed text-justify">
                UNAI Academy is dedicated to providing access to quality education through a reliable network of schools and colleges. Since our inception, we have served as a collaborative academic bridge, removing educational friction to nurture innovative thinkers. Our systems unify high-standard learning criteria, helping children enter colleges equipped with prior technical readiness.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed text-justify font-light">
                Whether you select our Montessori classrooms, smart STEM elementary routes, or Ivy-aligned higher colleges for engineering and management, you gain certified instructors and industry-relevant curriculum systems.
              </p>
            </div>

            {/* Collage design side */}
            <div className="relative">
              <div className="bg-gray-50 border border-gray-100 p-8 rounded-2xl shadow-xs text-left space-y-6">
                
                {/* Vision block */}
                <div>
                  <h4 className="text-lg font-heading font-bold text-blue-600 flex items-center gap-2">
                    <HeartHandshake className="h-5 w-5" />
                    Our Core Vision
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed mt-2 text-justify">
                    To transform community experiences, build self-reliant leaders, and inspire a world-class dual academic infrastructure that serves as a global model.
                  </p>
                </div>

                <div className="border-t border-gray-100 my-4" />

                {/* Mission block */}
                <div>
                  <h4 className="text-lg font-heading font-bold text-slate-800 flex items-center gap-2">
                    <Milestone className="h-5 w-5 text-slate-700" />
                    Our Core Mission
                  </h4>
                  <ul className="text-xs text-gray-500 leading-relaxed mt-2 space-y-1.5 list-disc pl-4 text-justify">
                    <li>Deliver robust career-integrated academic pathways globally.</li>
                    <li>Scale technology investments including AI smart whiteboards.</li>
                    <li>Secure scholarships for deserving children.</li>
                  </ul>
                </div>

              </div>
            </div>

          </div>

          {/* Mission values cards */}
          <div className="space-y-10 pt-10 border-t border-gray-100">
            <div className="text-center space-y-2">
              <h3 className="text-2xl md:text-3xl font-bold font-heading text-gray-900">
                Our Core Pillars
              </h3>
              <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">
                We believe in four fundamental educational principles
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {coreValues.map((val, i) => {
                const Icon = val.icon;
                return (
                  <div
                    key={i}
                    id={`core-value-card-${i}`}
                    className="p-6 border border-gray-100 rounded-2xl text-left bg-gray-50/50 hover:bg-white hover:border-blue-500 hover:shadow-md transition-all duration-300 space-y-3"
                  >
                    <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-heading font-bold text-base text-gray-950">{val.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{val.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chronological Timeline */}
          <div className="space-y-12 pt-16 border-t border-gray-100">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold font-mono text-blue-600 uppercase tracking-widest">
                Our Progress Path
              </span>
              <h3 className="text-2xl md:text-3xl font-bold font-heading text-gray-900">
                UNAI Development Timeline
              </h3>
            </div>

            <div className="relative border-l-2 border-blue-100 max-w-3xl mx-auto pl-8 sm:pl-10 space-y-10 py-5">
              {milestones.map((mil, idx) => {
                return (
                  <div
                    key={idx}
                    id={`milestone-item-${idx}`}
                    className="relative text-left space-y-2"
                  >
                    {/* Ring Badge Marker */}
                    <div className="absolute left-[-41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-blue-600 shadow-sm" />
                    
                    <div className="inline-block bg-blue-50 text-blue-700 font-mono font-bold text-xs px-2.5 py-0.5 rounded-md">
                      Year {mil.year}
                    </div>
                    
                    <h4 className="font-heading font-bold text-lg text-gray-900">
                      {mil.title}
                    </h4>
                    
                    <p className="text-xs text-gray-500 leading-relaxed text-justify max-w-2xl font-light">
                      {mil.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
