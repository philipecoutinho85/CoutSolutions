import React, { useState, useEffect } from 'react';
import { ArrowRight, Cloud, Code, Globe, Megaphone, Bot, Send, Smartphone, CheckCircle2, Search, Target, CheckSquare, Rocket, X, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { trackEvent } from '../lib/analytics';

const services = [
  {
    icon: Search,
    title: 'SEO e Estratégia Digital',
    description: 'Otimização técnica, conteúdo e estrutura de páginas para sua empresa ser encontrada no Google por quem já está buscando uma solução.',
    url: 'https://www.coutsolutions.com.br/servicos/seo'
  },
  {
    icon: Globe,
    title: 'Criação de Sites',
    description: 'Sites profissionais e landing pages com design, SEO, copy e experiência mobile para gerar confiança e oportunidades comerciais.',
    url: 'https://www.coutsolutions.com.br/servicos/criacao-de-sites'
  },
  {
    icon: Bot,
    title: 'Automação com IA',
    description: 'Automações, assistentes e fluxos inteligentes para reduzir tarefas repetitivas e melhorar atendimento, marketing e vendas.',
    url: 'https://www.coutsolutions.com.br/servicos/automacao-com-ia'
  },
  {
    icon: Megaphone,
    title: 'Tráfego Pago',
    description: 'Campanhas em Google Ads e Meta Ads com foco em geração de leads, conversão, mensuração e performance comercial.',
    url: 'https://www.coutsolutions.com.br/servicos/trafego-pago'
  },
  {
    icon: Smartphone,
    title: 'Aplicativos Mobile',
    description: 'Projetos sob demanda para empresas que precisam transformar ideias, processos ou serviços em experiências digitais para celular.',
    url: 'https://www.coutsolutions.com.br/servicos/aplicativos-mobile'
  },
  {
    icon: Cloud,
    title: 'Soluções em Nuvem',
    description: 'Consultoria para estruturar soluções digitais, integrações e infraestrutura em nuvem conforme a necessidade operacional do negócio.',
    url: 'https://www.coutsolutions.com.br/servicos/solucoes-em-nuvem'
  }
];

const serviceOptions = [
  'SEO e Estratégia Digital',
  'Criação de Sites',
  'Automação com IA',
  'Tráfego Pago',
  'Aplicativos Mobile',
  'Soluções em Nuvem',
  'Ainda não sei qual serviço preciso'
];

const steps = [
  {
    icon: Search,
    title: '1. Descoberta e Entendimento',
    description: 'Mergulhamos no seu negócio para entender sua ideia, seus desafios e seus objetivos antes de propor qualquer solução.',
  },
  {
    icon: Target,
    title: '2. Planejamento Estratégico',
    description: 'Desenhamos a arquitetura da solução, definimos prioridades e organizamos o plano de ação para transformar intenção em execução.',
  },
  {
    icon: CheckSquare,
    title: '3. Validação e Prototipagem',
    description: 'Validamos hipóteses rapidamente para garantir que a solução resolve um problema real antes de avançar para execução pesada.',
  },
  {
    icon: Rocket,
    title: '4. Execução Profissional',
    description: 'Com a estratégia validada, construímos e entregamos a solução com foco em clareza, performance e crescimento.',
  }
];

export default function Services() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceInterest: '',
    message: '',
    communicationConsent: false
  });
  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    email: '',
    serviceInterest: '',
    message: '',
    communicationConsent: '',
    captcha: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 });
  const [captchaInput, setCaptchaInput] = useState('');

  const generateCaptcha = () => {
    setCaptcha({
      num1: Math.floor(Math.random() * 10) + 1,
      num2: Math.floor(Math.random() * 10) + 1
    });
    setCaptchaInput('');
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      name: '',
      phone: '',
      email: '',
      serviceInterest: '',
      message: '',
      communicationConsent: '',
      captcha: ''
    };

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

    if (!formData.serviceInterest.trim()) {
      newErrors.serviceInterest = 'Selecione o serviço de interesse';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Mensagem é obrigatória';
      isValid = false;
    }

    if (!formData.communicationConsent) {
      newErrors.communicationConsent = 'É necessário concordar para receber comunicações relacionadas ao contato';
      isValid = false;
    }

    if (!captchaInput.trim()) {
      newErrors.captcha = 'Por favor, resolva o desafio de segurança';
      isValid = false;
    } else if (parseInt(captchaInput) !== captcha.num1 + captcha.num2) {
      newErrors.captcha = 'Resposta incorreta. Tente novamente.';
      isValid = false;
      generateCaptcha();
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      trackEvent('generate_lead', {
        form_name: 'contact_form',
        form_location: 'home_contact_section',
        lead_source: 'website',
        service_interest: formData.serviceInterest,
        communication_consent: formData.communicationConsent ? 'accepted' : 'not_accepted'
      });

      trackEvent('form_submit_attempt', {
        form_name: 'contact_form',
        form_location: 'home_contact_section',
        service_interest: formData.serviceInterest
      });

      try {
        const submissionData = new FormData();
        submissionData.append('name', formData.name);
        submissionData.append('phone', formData.phone);
        submissionData.append('email', formData.email);
        submissionData.append('service_interest', formData.serviceInterest);
        submissionData.append('message', formData.message);
        submissionData.append('communication_consent', formData.communicationConsent ? 'Sim, concordou em receber comunicações' : 'Não concordou');
        submissionData.append('_subject', `Novo contato do site - ${formData.serviceInterest}`);
        submissionData.append('_captcha', 'false');
        submissionData.append('_template', 'table');

        const response = await fetch('https://formsubmit.co/ajax/coutsolutions@gmail.com', {
          method: 'POST',
          headers: {
            Accept: 'application/json'
          },
          body: submissionData
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`FormSubmit response was not ok. Status: ${response.status}. Body: ${errorText}`);
        }

        trackEvent('form_submit_success', {
          form_name: 'contact_form',
          form_location: 'home_contact_section',
          service_interest: formData.serviceInterest
        });

        setIsSubmitted(true);
        setShowSuccessModal(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: '',
            phone: '',
            email: '',
            serviceInterest: '',
            message: '',
            communicationConsent: false
          });
          generateCaptcha();
        }, 3000);
      } catch (error) {
        trackEvent('form_submit_error', {
          form_name: 'contact_form',
          form_location: 'home_contact_section',
          service_interest: formData.serviceInterest
        });
        console.error('Erro ao enviar formulário:', error);
        alert('Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente.');
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (e.target instanceof HTMLInputElement && e.target.type === 'checkbox') {
      const checked = e.target.checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
      if (errors[name as keyof typeof errors]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
      return;
    }

    if (name === 'phone') {
      const numbers = value.replace(/\D/g, '');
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
        formattedValue = numbers.substring(0, 11).replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
      }
    }

    setFormData(prev => ({ ...prev, [name]: formattedValue }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="flex flex-col w-full">
      <section className="bg-white px-4 py-20 md:px-10 lg:px-20 xl:px-40 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#fd3661]">
              Nossas Soluções
            </span>
            <h2 className="max-w-[800px] text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl md:leading-tight dark:text-white">
              Serviços digitais com páginas próprias, intenção clara e foco em crescimento.
            </h2>
            <p className="max-w-[720px] text-base font-normal leading-relaxed text-slate-500 md:text-lg dark:text-slate-400">
              Cada serviço da Cout Solutions possui uma proposta específica: SEO, criação de sites, automação com IA, tráfego pago, aplicativos mobile e soluções em nuvem.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <a key={index} href={service.url} className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                      {service.description}
                    </p>
                  </div>
                  <span className="mt-auto flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-slate-300 dark:group-hover:text-[#fd3661]">
                    Saiba mais <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-20 md:px-10 lg:px-20 xl:px-40 dark:bg-slate-900/30 overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col gap-4 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#fd3661]">
              Nosso Método
            </span>
            <h2 className="max-w-[800px] text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl md:leading-tight dark:text-white">
              Etapas de Validação
            </h2>
            <p className="max-w-[720px] text-base font-normal leading-relaxed text-slate-500 md:text-lg dark:text-slate-400">
              Acreditamos que grandes projetos nascem de um entendimento profundo. Primeiro entendemos a sua ideia, validamos as hipóteses e só então começamos a executar de forma profissional e estruturada.
            </p>
          </div>

          <div className="relative flex flex-col gap-12 lg:gap-20">
            <div className="absolute left-[27px] top-8 bottom-8 hidden w-0.5 bg-slate-200 lg:block dark:bg-slate-800"></div>

            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative flex flex-col gap-6 lg:flex-row lg:gap-12 lg:items-start"
                >
                  <div className="flex items-center gap-6 lg:w-1/3 lg:flex-shrink-0">
                    <div className="relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[#fd3661] text-white shadow-lg shadow-[#fd3661]/30">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold leading-tight text-slate-900 dark:text-white lg:hidden">
                      {step.title}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-4 lg:w-2/3 lg:pt-3">
                    <h3 className="hidden text-2xl font-bold leading-tight text-slate-900 dark:text-white lg:block">
                      {step.title}
                    </h3>
                    <p className="text-base leading-relaxed text-slate-500 dark:text-slate-400 md:text-lg">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white px-4 py-20 md:px-10 lg:px-20 xl:px-40 dark:bg-slate-950">
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm md:p-12 lg:p-16 dark:border-slate-800 dark:bg-slate-900/50">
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
                <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Nome <span className="text-[#fd3661]">*</span></span>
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
                <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Telefone <span className="text-[#fd3661]">*</span></span>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(11) 90000-0000"
                  className={`h-12 w-full rounded-lg border bg-white px-4 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:ring-1 dark:bg-slate-800 dark:text-white dark:border-slate-700 ${errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-[#fd3661] focus:ring-[#fd3661]'}`}
                />
                {errors.phone && <span className="text-xs text-red-500">{errors.phone}</span>}
              </label>
            </div>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-200">E-mail <span className="text-[#fd3661]">*</span></span>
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
              <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Serviço de interesse <span className="text-[#fd3661]">*</span></span>
              <select
                name="serviceInterest"
                value={formData.serviceInterest}
                onChange={handleChange}
                className={`h-12 w-full rounded-lg border bg-white px-4 text-base text-slate-900 outline-none transition-colors focus:ring-1 dark:bg-slate-800 dark:text-white dark:border-slate-700 ${errors.serviceInterest ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-[#fd3661] focus:ring-[#fd3661]'}`}
              >
                <option value="">Selecione o serviço mais próximo da sua necessidade</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              {errors.serviceInterest && <span className="text-xs text-red-500">{errors.serviceInterest}</span>}
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Mensagem <span className="text-[#fd3661]">*</span></span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Conte-nos sobre os requisitos do seu projeto..."
                className={`w-full resize-none rounded-lg border bg-white px-4 py-3 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:ring-1 dark:bg-slate-800 dark:text-white dark:border-slate-700 ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-[#fd3661] focus:ring-[#fd3661]'}`}
              ></textarea>
              {errors.message && <span className="text-xs text-red-500">{errors.message}</span>}
            </label>

            <label className={`flex items-start gap-3 rounded-xl border bg-white p-4 dark:bg-slate-800 ${errors.communicationConsent ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'}`}>
              <input
                type="checkbox"
                name="communicationConsent"
                checked={formData.communicationConsent}
                onChange={handleChange}
                className="mt-1 h-4 w-4 flex-shrink-0 rounded border-slate-300 text-[#fd3661] focus:ring-[#fd3661]"
              />
              <span className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Concordo em receber comunicações da Cout Solutions relacionadas ao meu contato, diagnóstico, serviços e conteúdos estratégicos. Estou ciente de que posso solicitar o descadastramento a qualquer momento. <a href="/privacy" className="font-bold text-[#fd3661] hover:underline">Política de Privacidade</a>.
                {errors.communicationConsent && <span className="mt-1 block text-xs text-red-500">{errors.communicationConsent}</span>}
              </span>
            </label>

            <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-100/50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-200">
                <ShieldCheck className="h-4 w-4 text-[#fd3661]" />
                <span>Verificação de Segurança <span className="text-[#fd3661]">*</span></span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Para evitar spam, por favor responda: <strong>Quanto é {captcha.num1} + {captcha.num2}?</strong>
              </p>
              <input
                type="number"
                name="captcha"
                value={captchaInput}
                onChange={(e) => {
                  setCaptchaInput(e.target.value);
                  if (errors.captcha) setErrors(prev => ({ ...prev, captcha: '' }));
                }}
                placeholder="Sua resposta"
                className={`h-12 w-full sm:w-1/2 rounded-lg border bg-white px-4 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:ring-1 dark:bg-slate-900 dark:text-white dark:border-slate-600 ${errors.captcha ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-[#fd3661] focus:ring-[#fd3661]'}`}
              />
              {errors.captcha && <span className="text-xs text-red-500">{errors.captcha}</span>}
            </div>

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

      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative flex w-full max-w-sm flex-col items-center gap-4 rounded-2xl bg-white p-8 text-center shadow-2xl dark:bg-slate-900 dark:border dark:border-slate-800"
            >
              <button
                onClick={() => setShowSuccessModal(false)}
                className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-500 dark:bg-emerald-500/20">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Mensagem Enviada!</h3>
              <p className="text-slate-500 dark:text-slate-400">
                Agradecemos o seu contato. Retornaremos em até 24 horas.
              </p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="mt-4 w-full rounded-lg bg-[#fd3661] px-6 py-3 font-bold text-white transition-transform hover:scale-105 active:scale-95"
              >
                Fechar
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
