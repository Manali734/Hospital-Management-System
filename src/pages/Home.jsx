import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function Home() {
  return (
    <div>
      <div className="bg-hero-pattern bg-cover bg-center h-[600px] relative">
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl font-bold mb-8"
            >
              Welcome to the Eye Specialist Hospital
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl mb-8"
            >
              Providing exceptional eye care with cutting-edge technology and experienced specialists.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link to="/book-appointment" className="btn-primary text-xl">
                Book Appointment
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div data-aos="fade-up" className="bg-white p-8 rounded-lg shadow-md card-hover">
            <h3 className="text-2xl font-semibold mb-4 text-primary">Expert Doctors</h3>
            <p className="text-gray-600 text-lg">Our team of experienced eye specialists provides the highest quality care.</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="100" className="bg-white p-8 rounded-lg shadow-md card-hover">
            <h3 className="text-2xl font-semibold mb-4 text-primary">Modern Technology</h3>
            <p className="text-gray-600 text-lg">State-of-the-art equipment for accurate diagnosis and treatment.</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="200" className="bg-white p-8 rounded-lg shadow-md card-hover">
            <h3 className="text-2xl font-semibold mb-4 text-primary">Comprehensive Care</h3>
            <p className="text-gray-600 text-lg">Complete eye care solutions under one roof.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;