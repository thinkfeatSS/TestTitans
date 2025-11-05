'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { MapPin, Calendar, Clock, Users, CheckCircle, Phone, Mail } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const locations = [
  {
    city: 'Karachi',
    center: 'TestTitans Center - Gulshan-e-Iqbal',
    address: '123 Main Boulevard, Gulshan-e-Iqbal, Karachi',
    phone: '+92 300 1234567',
    email: 'karachi@testtitans.com',
    capacity: 50,
  },
  {
    city: 'Lahore',
    center: 'TestTitans Center - Johar Town',
    address: '456 Model Town Road, Johar Town, Lahore',
    phone: '+92 300 1234568',
    email: 'lahore@testtitans.com',
    capacity: 50,
  },
  {
    city: 'Islamabad',
    center: 'TestTitans Center - F-7',
    address: '789 F-7 Markaz, Islamabad',
    phone: '+92 300 1234569',
    email: 'islamabad@testtitans.com',
    capacity: 40,
  },
  {
    city: 'Multan',
    center: 'TestTitans Center - Cantt',
    address: '321 Cantt Area, Multan',
    phone: '+92 300 1234570',
    email: 'multan@testtitans.com',
    capacity: 30,
  },
];

const upcomingSessions = [
  {
    date: '2024-02-15',
    time: '09:00 AM',
    test: 'MDCAT Full Mock Test',
    location: 'Karachi',
    seats: 45,
    totalSeats: 50,
    price: 'Rs. 500',
  },
  {
    date: '2024-02-18',
    time: '09:00 AM',
    test: 'ECAT Full Mock Test',
    location: 'Lahore',
    seats: 35,
    totalSeats: 50,
    price: 'Rs. 500',
  },
  {
    date: '2024-02-20',
    time: '02:00 PM',
    test: 'IBA Test Mock Exam',
    location: 'Islamabad',
    seats: 28,
    totalSeats: 40,
    price: 'Rs. 600',
  },
  {
    date: '2024-02-22',
    time: '09:00 AM',
    test: 'NTS GAT General',
    location: 'Multan',
    seats: 25,
    totalSeats: 30,
    price: 'Rs. 450',
  },
  {
    date: '2024-02-25',
    time: '09:00 AM',
    test: 'CSS General Science',
    location: 'Karachi',
    seats: 48,
    totalSeats: 50,
    price: 'Rs. 700',
  },
  {
    date: '2024-02-28',
    time: '02:00 PM',
    test: 'University Entry Test',
    location: 'Lahore',
    seats: 42,
    totalSeats: 50,
    price: 'Rs. 550',
  },
];

const benefits = [
  'Experience authentic exam environment with proper invigilation',
  'Practice time management under real exam conditions',
  'Get instant results and detailed performance analysis',
  'Compare your performance with other test-takers',
  'Participate in group discussion sessions after the test',
  'Receive personalized feedback from our experts',
  'Network with other aspirants preparing for the same exams',
  'Access study materials and resources at the test center',
];

export default function PhysicalMockTestsPageContent() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="bg-white border-b">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900">Physical Mock Tests</span>
          </nav>
        </div>
      </section>

      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-purple-700 py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Physical Mock Tests</h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto">
              Experience real exam conditions at our dedicated test centers. Practice with authentic exam environment 
              and improve your performance with instant feedback and detailed analysis.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Physical Mock Tests?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get the most authentic exam experience with our physical mock test sessions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Sessions */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Upcoming Sessions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Register for our upcoming physical mock test sessions. Limited seats available!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingSessions.map((session, index) => (
              <motion.div
                key={`${session.date}-${session.test}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{session.test}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(session.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{session.time}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                        <MapPin className="h-4 w-4" />
                        <span>{session.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Available Seats</span>
                      <span className="text-sm font-semibold text-gray-900">{session.seats}/{session.totalSeats}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          session.seats / session.totalSeats > 0.5
                            ? 'bg-green-500'
                            : session.seats / session.totalSeats > 0.25
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${(session.seats / session.totalSeats) * 100}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Price</span>
                      <span className="text-lg font-bold text-primary-600">{session.price}</span>
                    </div>
                  </div>

                  <Button className="w-full" disabled={session.seats === 0}>
                    {session.seats === 0 ? 'Fully Booked' : 'Register Now'}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Test Centers */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Test Centers</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We have dedicated test centers in major cities across Pakistan for your convenience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location, index) => (
              <motion.div
                key={location.city}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">{location.city}</h3>
                      <p className="text-lg font-semibold text-primary-600 mb-2">{location.center}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <p className="text-gray-600 flex items-start gap-2">
                      <MapPin className="h-5 w-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <span>{location.address}</span>
                    </p>
                    <p className="text-gray-600 flex items-center gap-2">
                      <Phone className="h-5 w-5 text-gray-400" />
                      <a href={`tel:${location.phone}`} className="hover:text-primary-600 transition-colors">
                        {location.phone}
                      </a>
                    </p>
                    <p className="text-gray-600 flex items-center gap-2">
                      <Mail className="h-5 w-5 text-gray-400" />
                      <a href={`mailto:${location.email}`} className="hover:text-primary-600 transition-colors">
                        {location.email}
                      </a>
                    </p>
                    <div className="flex items-center gap-2 mt-4">
                      <Users className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-600">Capacity: <strong>{location.capacity} seats</strong></span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    View on Map
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'How do I register for a physical mock test?',
                answer: 'You can register online by selecting a session from the upcoming sessions above and clicking "Register Now". You\'ll receive a confirmation email with details.',
              },
              {
                question: 'What should I bring to the test center?',
                answer: 'Please bring a valid ID (CNIC or student card), your registration confirmation, and stationery (pen, pencil, eraser). Calculators and mobile phones are not allowed.',
              },
              {
                question: 'When will I get my results?',
                answer: 'Results are provided immediately after the test completion. You\'ll receive a detailed performance report within 2 hours via email.',
              },
              {
                question: 'Can I cancel or reschedule my registration?',
                answer: 'Yes, you can cancel or reschedule up to 48 hours before the test date. Cancellation charges may apply.',
              },
            ].map((faq, index) => (
              <motion.div
                key={faq.question}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

