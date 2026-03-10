import React, { useState } from 'react';
import { ArrowRight, Cloud, Code, Lightbulb, Megaphone, Palette, Send, Smartphone, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: '', phone: '', email: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefone é obrigatório';
      isValid = false;
    } else if (!/^\+?[\d\s-()]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Telefone inválido';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        await fetch("https://formsubmit.co/ajax/coutsolutions@gmail.com", {
          method: "POST",
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            message: formData.message,
            _subject: "Novo contato do site coutsolutions.com.br"
          })
        });
        
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({ name: '', phone: '', email: '', message: '' });
        }, 3000);
      } catch (error) {
        console.error("Erro ao enviar formulário:", error);
        alert("Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente.");
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    let formattedValue = value;
    if (name === 'phone') {
      // Remove tudo que não for número
      const numbers = value.replace(/\D/g, '');
      
      // Aplica a máscara (11) 90000-0000
      if (numbers.length <= 11) {
        formattedValue = numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        if (numbers.length > 2 && numbers.length <= 7) {
          formattedValue = numbers.replace(/(\d{2})(\d+)/, '($1) $2');
        } else if (numbers.length > 7) {
          formattedValue = numbers.replace(/(\d{2})(\d{5})(\d+)/, '($1) $2-$3');
        } else if (numbers.length > 0) {
          formattedValue = numbers.replace(/(\d+)/, '($1');
        }
      } else {
        // Se passar de 11 dígitos, mantém o formato máximo
        formattedValue = numbers.substring(0, 11).replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
      }
    }

    setFormData(prev => ({ ...prev, [name]: formattedValue }));
    // Clear error when typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Services Section */}
      <section className="bg-white px-4 py-20 md:px-10 lg:px-20 xl:px-40 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#fd3661]">
              O que fazemos
            </span>
            <h2 className="max-w-[800px] text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl md:leading-tight dark:text-white">
              Serviços digitais abrangentes para acelerar seu crescimento.
            </h2>
            <p className="max-w-[720px] text-base font-normal leading-relaxed text-slate-500 md:text-lg dark:text-slate-400">
              Combinamos estratégia, design e tecnologia para construir marcas que importam. Explore nossos principais serviços projetados para o cenário digital moderno.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Service Card 1 */}
            <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                <Lightbulb className="h-6 w-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">
                  Estratégia Digital
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Estratégias baseadas em dados para posicionar sua marca de forma eficaz no cenário digital. Analisamos, planejamos e executamos para o máximo impacto.
                </p>
              </div>
              <a href="#" className="mt-auto flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-slate-300 dark:group-hover:text-[#fd3661]">
                Saiba mais <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Service Card 2 */}
            <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                <Code className="h-6 w-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">
                  Desenvolvimento Web
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Sites personalizados e de alta performance adaptados às necessidades específicas do seu negócio. Arquitetura escalável e código limpo.
                </p>
              </div>
              <a href="#" className="mt-auto flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-slate-300 dark:group-hover:text-[#fd3661]">
                Saiba mais <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Service Card 3 */}
            <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                <Palette className="h-6 w-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">
                  Design de Produto
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Design centrado no usuário que cria experiências envolventes e intuitivas. De wireframes a protótipos de alta fidelidade.
                </p>
              </div>
              <a href="#" className="mt-auto flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-slate-300 dark:group-hover:text-[#fd3661]">
                Saiba mais <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Service Card 4 */}
            <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                <Megaphone className="h-6 w-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">
                  Marketing
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Alcance seu público com precisão. SEO, mídias sociais e campanhas de publicidade paga que convertem.
                </p>
              </div>
              <a href="#" className="mt-auto flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-slate-300 dark:group-hover:text-[#fd3661]">
                Saiba mais <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Service Card 5 */}
            <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                <Smartphone className="h-6 w-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">
                  Aplicativos Mobile
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Aplicativos móveis nativos e multiplataforma. Desenvolvemos para iOS e Android com foco em performance.
                </p>
              </div>
              <a href="#" className="mt-auto flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-slate-300 dark:group-hover:text-[#fd3661]">
                Saiba mais <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Service Card 6 */}
            <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                <Cloud className="h-6 w-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">
                  Soluções em Nuvem
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Serviços de infraestrutura em nuvem seguros e escaláveis. Migração, gerenciamento e otimização para o seu negócio.
                </p>
              </div>
              <a href="#" className="mt-auto flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-slate-300 dark:group-hover:text-[#fd3661]">
                Saiba mais <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-slate-50 px-4 py-20 md:px-10 lg:px-20 xl:px-40 dark:bg-slate-900/30">
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-12 lg:p-16 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#fd3661]">
              Entre em Contato
            </span>
            <h2 className="mt-2 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">
              Quanto vale descobrir exatamente o que esta impedindo sua empresa de Crescer?
            </h2>
            <p className="mt-4 text-base text-slate-500 md:text-lg dark:text-slate-400">
              Preencha o formulário abaixo e retornaremos em até 24 horas.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Nome</span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="João Silva"
                  className={`h-12 w-full rounded-lg border bg-white px-4 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:ring-1 dark:bg-slate-800 dark:text-white dark:border-slate-700 ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-[#fd3661] focus:ring-[#fd3661]'}`}
                />
                {errors.name && <span className="text-xs text-red-500">{errors.name}</span>}
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Telefone</span>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+55 (11) 90000-0000"
                  className={`h-12 w-full rounded-lg border bg-white px-4 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:ring-1 dark:bg-slate-800 dark:text-white dark:border-slate-700 ${errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-[#fd3661] focus:ring-[#fd3661]'}`}
                />
                {errors.phone && <span className="text-xs text-red-500">{errors.phone}</span>}
              </label>
            </div>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-200">E-mail</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="joao@exemplo.com"
                className={`h-12 w-full rounded-lg border bg-white px-4 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:ring-1 dark:bg-slate-800 dark:text-white dark:border-slate-700 ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-[#fd3661] focus:ring-[#fd3661]'}`}
              />
              {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Mensagem</span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Conte-nos sobre os requisitos do seu projeto..."
                className="w-full resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-[#fd3661] focus:ring-1 focus:ring-[#fd3661] dark:bg-slate-800 dark:text-white dark:border-slate-700"
              ></textarea>
            </label>
            <div className="mt-4 flex justify-center">
              <button
                type="submit"
                disabled={isSubmitted}
                className={`group flex h-12 w-full min-w-[200px] items-center justify-center gap-2 rounded-lg px-8 text-base font-bold text-white transition-all sm:w-auto ${isSubmitted ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-[#fd3661] hover:bg-red-600 active:scale-95'}`}
              >
                {isSubmitted ? (
                  <>
                    Enviado com sucesso
                    <CheckCircle2 className="h-5 w-5" />
                  </>
                ) : (
                  <>
                    Enviar Mensagem
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
