import { motion } from 'motion/react';
import { MapPin, Phone, Clock } from 'lucide-react';

export function Location() {
  return (
    <section id="localizacao" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Onde Estamos
          </h2>
          <p className="text-lg text-amber-700">
            Visite-nos em São Francisco - MG
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-amber-900 mb-2">Endereço</h3>
                  <p className="text-amber-700">
                    Rua das Flores, 123<br />
                    Centro, São Francisco - MG<br />
                    CEP: 35640-000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-amber-900 mb-2">Horário de Funcionamento</h3>
                  <p className="text-amber-700">
                    Segunda a Sábado: 6h às 19h<br />
                    Domingo: 6h às 12h
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-amber-900 mb-2">Contato</h3>
                  <p className="text-amber-700">
                    (31) 99999-9999<br />
                    contato@padariapaopuro.com.br
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-amber-100 rounded-2xl overflow-hidden shadow-lg h-full min-h-[400px] flex items-center justify-center"
            >
              <div className="text-center p-8">
                <MapPin className="w-16 h-16 text-amber-600 mx-auto mb-4" />
                <p className="text-amber-800 text-lg font-semibold">
                  São Francisco - MG
                </p>
                <p className="text-amber-700 mt-2">
                  Centro da Cidade
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
