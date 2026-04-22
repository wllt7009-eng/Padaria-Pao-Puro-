import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-amber-950 text-amber-100 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-amber-50 mb-4">
              Padaria Pão Puro
            </h3>
            <p className="text-amber-200">
              Tradição e qualidade desde 2004.<br />
              Pães frescos todos os dias.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-amber-50 mb-4">
              Horário de Funcionamento
            </h4>
            <p className="text-amber-200">
              Segunda a Sábado: 6h às 19h<br />
              Domingo: 6h às 12h
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-amber-50 mb-4">
              Contato
            </h4>
            <p className="text-amber-200">
              (31) 99999-9999<br />
              contato@padariapaopuro.com.br<br />
              São Francisco - MG
            </p>
          </div>
        </div>

        <div className="border-t border-amber-800 pt-8 text-center">
          <p className="text-amber-200 flex items-center justify-center gap-2">
            Feito com <Heart className="w-4 h-4 text-red-500 fill-current" /> pela Padaria Pão Puro
          </p>
          <p className="text-amber-300 text-sm mt-2">
            © 2026 Padaria Pão Puro. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
