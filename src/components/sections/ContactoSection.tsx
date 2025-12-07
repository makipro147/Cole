'use client';

import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AdmisionForm } from '@/components/forms/AdmisionForm';

export function ContactoSection() {
    return (
        <section id="contacto" className="py-20 md:py-32 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-navy-600/20 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <ScrollReveal className="text-center mb-16">
                    <span className="inline-block px-4 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-sm font-medium mb-4">
                        Contáctanos
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                        Solicita Información
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Estamos aquí para resolver todas tus dudas. Completa el formulario
                        y nos pondremos en contacto contigo.
                    </p>
                </ScrollReveal>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Contact Info */}
                    <ScrollReveal direction="left" className="order-2 lg:order-1">
                        <div className="h-full flex flex-col">
                            {/* Info Cards */}
                            <div className="space-y-4 mb-8">
                                {/* Location */}
                                <div className="bg-navy-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-5 flex items-start gap-4 hover:border-gold-500/20 transition-colors group">
                                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold mb-1">Ubicación</h4>
                                        <p className="text-gray-400 text-sm">
                                            Av. Los Laureles 123, El Porvenir
                                            <br />
                                            Trujillo, La Libertad, Perú
                                        </p>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="bg-navy-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-5 flex items-start gap-4 hover:border-gold-500/20 transition-colors group">
                                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold mb-1">Teléfono</h4>
                                        <a href="tel:+51944123456" className="text-gray-400 text-sm hover:text-gold-400 transition-colors">
                                            +51 944 123 456
                                        </a>
                                        <p className="text-gray-500 text-xs mt-1">Lun - Vie: 7:00 AM - 4:00 PM</p>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="bg-navy-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-5 flex items-start gap-4 hover:border-gold-500/20 transition-colors group">
                                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold mb-1">Correo</h4>
                                        <a href="mailto:informes@csmp.edu.pe" className="text-gray-400 text-sm hover:text-gold-400 transition-colors">
                                            informes@csmp.edu.pe
                                        </a>
                                        <p className="text-gray-500 text-xs mt-1">Respuesta en menos de 24 horas</p>
                                    </div>
                                </div>

                                {/* WhatsApp */}
                                <a
                                    href="https://wa.me/51944123456?text=Hola,%20me%20interesa%20información%20sobre%20el%20colegio"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5 flex items-center gap-4 hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-all group"
                                >
                                    <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.47,14.38c-.29-.14-1.7-.84-1.96-.94s-.46-.14-.65.14-.75.94-.92,1.13-.34.21-.63.07a7.94,7.94,0,0,1-2.34-1.44,8.73,8.73,0,0,1-1.62-2.01c-.17-.29,0-.45.13-.59s.29-.34.43-.51a1.93,1.93,0,0,0,.29-.48.53.53,0,0,0,0-.51c-.07-.14-.65-1.56-.89-2.14s-.47-.49-.65-.49-.36,0-.55,0a1.06,1.06,0,0,0-.77.36,3.22,3.22,0,0,0-1,2.39,5.58,5.58,0,0,0,1.17,2.97,12.8,12.8,0,0,0,4.9,4.33,16.62,16.62,0,0,0,1.64.6,3.93,3.93,0,0,0,1.81.11,2.96,2.96,0,0,0,1.94-1.37,2.4,2.4,0,0,0,.17-1.37C17.93,14.52,17.75,14.45,17.47,14.38Z" />
                                            <path d="M12,0A12,12,0,0,0,1.82,18.09L0,24l6.09-1.56A12,12,0,1,0,12,0Zm0,22A10,10,0,0,1,5.34,19.7L5,19.5l-3.5.92.93-3.4-.22-.35A10,10,0,1,1,12,22Z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-white font-semibold">WhatsApp Directo</h4>
                                        <p className="text-emerald-400 text-sm">Escríbenos ahora →</p>
                                    </div>
                                </a>
                            </div>

                            {/* Map */}
                            <div className="flex-1 min-h-[250px] bg-navy-900/50 rounded-2xl overflow-hidden border border-white/5">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.654!2d-79.02!3d-8.08!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMDQnNDguMCJTIDc5wrAwMScxMi4wIlc!5e0!3m2!1sen!2spe!4v1234567890"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, minHeight: '250px' }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                                />
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Form */}
                    <ScrollReveal direction="right" className="order-1 lg:order-2">
                        <div className="bg-navy-900/50 backdrop-blur-sm border border-white/5 rounded-3xl p-6 md:p-8 lg:p-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-14 h-14 bg-gold-500 rounded-2xl flex items-center justify-center">
                                    <svg className="w-7 h-7 text-navy-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-white text-xl font-display font-bold">
                                        Formulario de Admisión
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Complete los datos para iniciar el proceso
                                    </p>
                                </div>
                            </div>

                            <AdmisionForm />
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
