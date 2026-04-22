import { motion } from 'motion/react';
import img1 from '../../imports/1000813206.jpg';
import img2 from '../../imports/1000813207.jpg';
import img3 from '../../imports/1000813208.jpg';
import img4 from '../../imports/1000813201.jpg';

interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Pão Francês",
    description: "Crocante por fora, macio por dentro. Assado no mesmo dia.",
    image: img1,
    category: "Pães"
  },
  {
    id: 2,
    name: "Croissant",
    description: "Folhado artesanal, perfeito para o café da manhã.",
    image: img2,
    category: "Pães"
  },
  {
    id: 3,
    name: "Pão de Forma",
    description: "Macio e saboroso, ideal para sanduíches.",
    image: img3,
    category: "Pães"
  },
  {
    id: 4,
    name: "Bolo de Chocolate",
    description: "Bolo caseiro de chocolate, receita tradicional da família.",
    image: img4,
    category: "Bolos"
  },
  {
    id: 5,
    name: "Bolo de Cenoura",
    description: "Com cobertura de chocolate, úmido e delicioso.",
    image: img1,
    category: "Bolos"
  },
  {
    id: 6,
    name: "Sanduíches",
    description: "Variedade de sanduíches frescos com ingredientes selecionados.",
    image: img2,
    category: "Lanches"
  }
];

export function Products() {
  const categories = ["Todos", "Pães", "Bolos", "Lanches"];
  
  return (
    <section id="produtos" className="py-20 bg-amber-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Nossos Produtos
          </h2>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            Feitos com carinho e ingredientes de qualidade
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {product.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-amber-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-amber-700">
                  {product.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}