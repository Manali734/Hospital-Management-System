import { motion } from 'framer-motion';

function Treatments() {
  const treatments = [
    {
      name: "Cataract Surgery",
      description: "Advanced surgical procedure to remove clouded lens and replace with artificial lens."
    },
    {
      name: "LASIK Surgery",
      description: "Laser eye surgery to correct vision problems including nearsightedness, farsightedness, and astigmatism."
    },
    {
      name: "Glaucoma Treatment",
      description: "Comprehensive treatment options including medication, laser therapy, and surgery."
    },
    {
      name: "Retinal Treatment",
      description: "Treatment for various retinal conditions including diabetic retinopathy and macular degeneration."
    },
    {
      name: "Pediatric Eye Care",
      description: "Specialized eye care services for children including vision screening and treatment of eye conditions."
    }
  ];

  return (
    <div>
      <div className="bg-treatment-pattern bg-cover bg-center h-[300px] relative mb-12">
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-header text-white"
          >
            Our Treatments
          </motion.h1>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {treatments.map((treatment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-md card-hover"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <h2 className="text-3xl font-semibold mb-4 text-primary">{treatment.name}</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{treatment.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Treatments;