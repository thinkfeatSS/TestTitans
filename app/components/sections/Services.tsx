import React from 'react';

const servicesList = [
  { id: 1, title: 'Automated Testing', description: 'Ensure your software is bug-free with our automated testing services.' },
  { id: 2, title: 'Performance Testing', description: 'Optimize your application’s performance under various conditions.' },
  { id: 3, title: 'Security Testing', description: 'Identify vulnerabilities and secure your applications against threats.' },
  { id: 4, title: 'User Acceptance Testing', description: 'Validate the end-user experience and ensure satisfaction.' },
];

const Services: React.FC = () => {
  return (
    <section className="services">
      <h2 className="text-2xl font-bold mb-4">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {servicesList.map(service => (
          <div key={service.id} className="service-card p-4 border rounded shadow">
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;