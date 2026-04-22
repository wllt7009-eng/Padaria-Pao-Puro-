import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import heroImage from '../../imports/1000813201.jpg';

export function Hero() {
  const whatsappNumber = "5531999999999"; // Número de exemplo
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de fazer um pedido na Padaria Pão Puro 🍞");
  
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${heroImage}')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950/90 via-amber-900/80 to-amber-800/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-amber-50">
            Pães frescos todos os dias
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-amber-100 max-w-2xl mx-auto">
            Qualidade e sabor direto para você
          </p>
          
          <motion.a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Fazer pedido no WhatsApp
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 1, duration: 0.5 },
            y: { repeat: Infinity, duration: 1.5 }
          }}
        >
          <div className="w-6 h-10 border-2 border-amber-200 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-amber-200 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}