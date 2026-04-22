import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export function About() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Heart className="w-12 h-12 text-amber-600 mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6">
              Nossa História
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-lg text-amber-800 leading-relaxed"
          >
            <p>
              A <span className="font-bold text-amber-900">Padaria Pão Puro</span> nasceu do sonho de uma família 
              apaixonada por pães e pela arte da panificação. Há mais de 20 anos, começamos em 
              um pequeno forno caseiro em São Francisco, Minas Gerais.
            </p>
            <p>
              Hoje, continuamos mantendo as mesmas receitas tradicionais que conquistaram o 
              coração da nossa cidade. Cada pão é feito com ingredientes selecionados, muito 
              carinho e dedicação.
            </p>
            <p>
              Nossa missão é levar para sua mesa o sabor de pães fresquinhos, bolos caseiros 
              e lanches deliciosos, mantendo a tradição e qualidade que nos tornaram referência 
              em São Francisco.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
