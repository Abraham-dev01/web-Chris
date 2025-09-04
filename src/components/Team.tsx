import React from 'react';

const Team = () => {
  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "CEO & Founder",
      image: "👨‍💼"
    },
    {
      name: "Maria Rodriguez",
      role: "Lead Developer",
      image: "👩‍💻"
    },
    {
      name: "David Kim",
      role: "UX Designer",
      image: "👨‍🎨"
    },
    {
      name: "Sarah Williams",
      role: "Project Manager",
      image: "👩‍💼"
    }
  ];

  return (
    <section id="team" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Team</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the talented individuals who make our projects successful.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center">
              <div className="w-32 h-32 mx-auto bg-gray-200 rounded-full flex items-center justify-center text-4xl mb-4">
                {member.image}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;