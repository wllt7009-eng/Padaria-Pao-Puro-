import { motion } from 'motion/react';
import { Clock, Award, HeartHandshake } from 'lucide-react';

const differentials = [
  {
    icon: Clock,
    title: "Produtos Frescos Diariamente",
    description: "Nossos pães são assados todos os dias, garantindo frescor e qualidade incomparáveis."
  },
  {
    icon: Award,
    title: "Ingredientes de Qualidade",
    description: "Selecionamos cuidadosamente cada ingrediente para oferecer o melhor sabor."
  },
  {
    icon: HeartHandshake,
    title: "Atendimento Rápido e Acolhedor",
    description: "Nossa equipe está sempre pronta para atender você com um sorriso no rosto."
  }
];

export function Differentials() {
  return (
    <section className="py-20 bg-gradient-to-b from-amber-100 to-amber-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Nossos Diferenciais
          </h2>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            O que nos torna especiais
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-600 text-white rounded-full mb-6">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-3">
                {item.title}
              </h3>
              <p className="text-amber-700">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
