import { motion } from 'framer-motion';

function About() {
  return (
    <div>
      <div className="bg-about-pattern bg-cover bg-center h-[300px] relative mb-12">
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-header text-white"
          >
            About Us
          </motion.h1>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div data-aos="fade-right">
            <h2 className="text-3xl font-semibold mb-6 text-primary">Our Mission</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              At Eye Specialist Hospital, we are dedicated to providing exceptional eye care services
              using the latest technology and evidence-based practices. Our team of experienced
              specialists is committed to ensuring the best possible outcomes for our patients.
            </p>
            
            <h2 className="text-3xl font-semibold mb-6 text-primary">Our Staff</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our medical team consists of board-certified ophthalmologists, optometrists, and
              trained support staff who work together to deliver comprehensive eye care services.
            </p>
          </div>
          
          <div data-aos="fade-left">
            <h2 className="text-3xl font-semibold mb-6 text-primary">Our Services</h2>
            <ul className="space-y-4 text-lg">
              {[
                'Comprehensive Eye Examinations',
                'Cataract Surgery',
                'LASIK Eye Surgery',
                'Glaucoma Treatment',
                'Diabetic Eye Care',
                'Pediatric Eye Care',
                'Contact Lens Fitting'
              ].map((service, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center text-gray-600"
                >
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  {service}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
