
import React, { useState, useEffect } from 'react';
import { MENU_DATA, MenuItem, MenuCategory } from './constants';

const Header: React.FC = () => (
  <header className="bg-black border-b border-shaolin-red py-6 px-4">
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">
          SHAOLIN <span className="text-shaolin-red">SUSHI</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-1 uppercase tracking-widest">A culinária japonesa com o toque do mestre</p>
      </div>
      <div className="flex flex-col items-center md:items-end text-sm text-zinc-300 gap-1">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-shaolin-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          <span>Av. Nações Unidas, 1191 - Vila Margarida, S.V.</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.511.895 3.013 1.348 4.625 1.348 5.576 0 10.114-4.538 10.117-10.115.002-2.701-1.051-5.239-2.964-7.153-1.913-1.912-4.453-2.964-7.153-2.964-5.579 0-10.117 4.537-10.12 10.115-.001 1.787.477 3.53 1.383 5.05l-1.029 3.756 3.841-1.007zm10.511-6.19c-.312-.156-1.849-.912-2.135-1.017-.286-.104-.494-.156-.701.156-.207.312-.803 1.017-.984 1.225-.182.208-.364.234-.676.078-.312-.156-1.318-.486-2.511-1.549-.928-.828-1.554-1.85-1.736-2.162-.182-.312-.019-.481.137-.636.141-.14.312-.364.468-.547.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.547-.078-.156-.701-1.69-.961-2.314-.253-.607-.511-.524-.701-.534-.182-.01-.39-.011-.598-.011s-.546.078-.832.39c-.286.312-1.092 1.067-1.092 2.601s1.118 3.016 1.274 3.224c.156.208 2.199 3.357 5.328 4.706.744.321 1.325.512 1.777.656.748.237 1.43.203 1.968.123.599-.089 1.849-.755 2.109-1.483.26-.728.26-1.353.182-1.483-.078-.13-.286-.208-.598-.364z"/></svg>
          <span className="font-bold">13 99778-6383</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-shaolin-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span>Terça a Domingo: 19:00 às 01:00</span>
        </div>
      </div>
    </div>
  </header>
);

const Footer: React.FC = () => (
  <footer className="bg-black py-10 px-4 border-t border-zinc-800 mt-12">
    <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
      <div className="flex gap-4">
        <a 
          href="https://www.instagram.com/shaolin.sushi/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-zinc-800 p-3 rounded-full hover:bg-shaolin-red transition-colors duration-300"
          aria-label="Siga-nos no Instagram"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.412.56.216.96.474 1.38.894.42.42.678.82.894 1.38.163.422.358 1.057.412 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.249 1.805-.412 2.227-.216.56-.474.96-.894 1.38-.42.42-.82.678-1.38.894-.422.163-1.057.358-2.227.412-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.805-.249-2.227-.412-.56-.216-.96-.474-1.38-.894-.42-.42-.678-.82-.894-1.38-.163-.422-.358-1.057-.412-2.227-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.054-1.17.249-1.805.412-2.227.216-.56.474-.96.894-1.38.42-.42.82-.678 1.38-.894.422-.163 1.057-.358 2.227-.412 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.277.057-2.15.26-2.914.558-.788.306-1.457.715-2.122 1.381-.666.666-1.075 1.334-1.381 2.122-.298.764-.501 1.637-.558 2.914-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.057 1.277.26 2.15.558 2.914.306.788.715 1.457 1.381 2.122.666.666 1.334 1.075 2.122 1.381.764.298 1.637.501 2.914.558 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.277-.057 2.15-.26 2.914-.558.788-.306 1.457-.715 2.122-1.381.666-.666 1.075-1.334 1.381-2.122.298-.764.501-1.637.558-2.914.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.057-1.277-.26-2.15-.558-2.914-.306-.788-.715-1.457-1.381-2.122-.666-.666-1.334-1.075-2.122-1.381-.764-.298-1.637-.501-2.914-.558-1.28-.058-1.688-.072-4.947-.072zM12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
        </a>
        <a 
          href="https://wa.me/5513997786383" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-zinc-800 p-3 rounded-full hover:bg-green-600 transition-colors duration-300"
          aria-label="Fale conosco no WhatsApp"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.212l-.639 2.333 2.388-.626c.9.58 1.956.885 3.023.886h.001c3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.765-5.768-5.765zm3.431 8.23c-.156.438-.9.844-1.245.9s-.677.104-1.912-.412c-1.488-.623-2.446-2.139-2.521-2.239-.075-.1-.6-.798-.6-1.526 0-.728.382-1.087.517-1.237.135-.15.293-.187.391-.187s.195.004.28.008c.092.004.215-.035.337.257.123.293.424 1.033.46 1.107.037.075.061.162.012.261-.049.098-.074.159-.148.245-.075.086-.157.192-.224.257-.075.074-.153.155-.066.304.087.15.385.636.827 1.03.569.508 1.047.665 1.197.74.15.075.237.062.325-.04.087-.101.373-.434.472-.584.099-.15.197-.126.331-.077.134.049.85.401.996.474.146.074.244.11.279.171.035.061.035.353-.121.791z"/></svg>
        </a>
      </div>
      <div className="text-center text-zinc-500 text-xs">
        <p>© {new Date().getFullYear()} Shaolin Sushi. Todos os direitos reservados.</p>
        <p className="mt-1 italic">Não jogue este impresso em vias públicas.</p>
      </div>
    </div>
  </footer>
);

const MenuSectionComponent: React.FC<{ category: MenuCategory }> = ({ category }) => (
  <section className={`mb-10 ${category.highlight ? 'ring-2 ring-shaolin-red p-6 rounded-xl bg-shaolin-red/5' : ''}`}>
    <h2 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${category.highlight ? 'text-shaolin-red' : 'text-white border-l-4 border-shaolin-red pl-4'}`}>
      {category.title}
      {category.highlight && (
        <span className="bg-shaolin-red text-white text-[10px] uppercase px-2 py-0.5 rounded-full animate-pulse">Melhor Preço</span>
      )}
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
      {category.items.map((item, idx) => (
        <div key={idx} className="flex flex-col group py-2 border-b border-zinc-800/50 hover:border-zinc-700 transition-colors">
          <div className="flex justify-between items-baseline gap-2">
            <span className="font-medium text-zinc-200 group-hover:text-white transition-colors">{item.name}</span>
            <div className="flex-grow border-b border-dotted border-zinc-700 mx-2"></div>
            {typeof item.price === 'string' ? (
              <span className="font-bold text-shaolin-red whitespace-nowrap">{item.price}</span>
            ) : (
              <div className="flex gap-4 text-xs">
                <div className="flex flex-col items-center">
                  <span className="text-zinc-500 uppercase text-[8px]">Peq.</span>
                  <span className="font-bold text-shaolin-red">{item.price.small}</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-zinc-500 uppercase text-[8px]">Gde.</span>
                  <span className="font-bold text-shaolin-red">{item.price.large}</span>
                </div>
              </div>
            )}
          </div>
          {item.description && (
            <p className="text-zinc-500 text-[11px] leading-tight mt-1">{item.description}</p>
          )}
        </div>
      ))}
    </div>
  </section>
);

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-shaolin-red selection:text-white">
      <Header />
      
      <main className="flex-grow max-w-4xl mx-auto w-full px-4 pt-10">
        {/* Banner Hero */}
        <div className="relative overflow-hidden rounded-2xl mb-16 bg-gradient-to-br from-shaolin-red/20 to-black border border-shaolin-red/30 p-8 md:p-12 text-center">
          <div className="absolute top-0 right-0 w-32 h-32 bg-shaolin-red/10 blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-shaolin-red/10 blur-3xl -z-10"></div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Sabor que Transforma!</h2>
          <p className="text-zinc-400 max-w-lg mx-auto mb-8">Experimente o melhor da culinária japonesa em São Vicente. Ingredientes frescos e preparados com maestria.</p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://wa.me/5513997786383" 
              className="bg-shaolin-red hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-shaolin-red/20 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              Pedir via WhatsApp
            </a>
            <a 
              href="https://www.instagram.com/shaolin.sushi/" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-full border border-white/20 transition-all flex items-center gap-2"
            >
              Ver no Instagram
            </a>
          </div>
        </div>

        {/* Categories Navigation (Optional/Helpful for SEO) */}
        <div className="flex overflow-x-auto gap-4 mb-12 no-scrollbar pb-2">
           {MENU_DATA.map((cat, i) => (
             <a 
               key={i} 
               href={`#category-${i}`}
               className="whitespace-nowrap bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-full text-xs text-zinc-300 transition-colors border border-zinc-700"
             >
               {cat.title}
             </a>
           ))}
        </div>

        {/* Menu Grid */}
        <div className="space-y-12">
          {MENU_DATA.map((category, index) => (
            <div id={`category-${index}`} key={index}>
              <MenuSectionComponent category={category} />
            </div>
          ))}
        </div>

        {/* Local Business Info for SEO */}
        <section className="mt-20 p-8 bg-zinc-800/50 rounded-2xl border border-zinc-700/50">
          <h3 className="text-xl font-bold mb-4 text-white">Onde estamos</h3>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1 space-y-4">
              <p className="text-zinc-400">
                Localizado no coração de São Vicente, o <strong className="text-zinc-200">Shaolin Sushi</strong> oferece um ambiente acolhedor e o delivery mais rápido da região da Vila Margarida.
              </p>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-3">
                  <span className="text-shaolin-red">●</span> 
                  Av. Nações Unidas, 1191 - Vila Margarida, São Vicente - SP
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-shaolin-red">●</span> 
                  Aberto de Terça a Domingo
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-shaolin-red">●</span> 
                  Horário: 19:00 às 01:00
                </p>
              </div>
            </div>
            <div className="w-full md:w-64 h-48 bg-zinc-900 rounded-xl flex items-center justify-center text-zinc-600 border border-zinc-700 overflow-hidden relative">
               <img src="https://picsum.photos/400/300?grayscale&blur=2" alt="Localização Shaolin Sushi" className="w-full h-full object-cover opacity-50" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Av.+Nações+Unidas,+1191+-+Vila+Margarida,+S.V." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-black/80 px-4 py-2 rounded-lg text-xs font-bold text-white hover:bg-shaolin-red transition-colors"
                  >
                    Abrir no Google Maps
                  </a>
               </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/5513997786383" 
        target="_blank" 
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform flex items-center gap-2 ${isScrolled ? 'scale-100' : 'scale-100 md:scale-0'}`}
        aria-label="Peça pelo WhatsApp"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.511.895 3.013 1.348 4.625 1.348 5.576 0 10.114-4.538 10.117-10.115.002-2.701-1.051-5.239-2.964-7.153-1.913-1.912-4.453-2.964-7.153-2.964-5.579 0-10.117 4.537-10.12 10.115-.001 1.787.477 3.53 1.383 5.05l-1.029 3.756 3.841-1.007zm10.511-6.19c-.312-.156-1.849-.912-2.135-1.017-.286-.104-.494-.156-.701.156-.207.312-.803 1.017-.984 1.225-.182.208-.364.234-.676.078-.312-.156-1.318-.486-2.511-1.549-.928-.828-1.554-1.85-1.736-2.162-.182-.312-.019-.481.137-.636.141-.14.312-.364.468-.547.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.547-.078-.156-.701-1.69-.961-2.314-.253-.607-.511-.524-.701-.534-.182-.01-.39-.011-.598-.011s-.546.078-.832.39c-.286.312-1.092 1.067-1.092 2.601s1.118 3.016 1.274 3.224c.156.208 2.199 3.357 5.328 4.706.744.321 1.325.512 1.777.656.748.237 1.43.203 1.968.123.599-.089 1.849-.755 2.109-1.483.26-.728.26-1.353.182-1.483-.078-.13-.286-.208-.598-.364z"/></svg>
        <span className="hidden md:inline font-bold">Pedir agora</span>
      </a>
    </div>
  );
};

export default App;
