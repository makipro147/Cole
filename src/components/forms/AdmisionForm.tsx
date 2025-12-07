'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AdmissionRequestCreateSchema, type AdmissionRequestCreateModel } from '@/lib/models/AdmissionRequest';

const GRADE_OPTIONS = [
    { value: 'primaria-6', label: '6° Primaria (actual)' },
    { value: '1-secundaria', label: '1° Secundaria' },
    { value: '2-secundaria', label: '2° Secundaria' },
    { value: '3-secundaria', label: '3° Secundaria' },
    { value: '4-secundaria', label: '4° Secundaria' },
    { value: '5-secundaria', label: '5° Secundaria' },
];

interface FormState {
    parent_name: string;
    email: string;
    phone: string;
    student_name: string;
    current_grade: string;
    desired_grade: string;
    message: string;
}

const initialFormState: FormState = {
    parent_name: '',
    email: '',
    phone: '',
    student_name: '',
    current_grade: '',
    desired_grade: '',
    message: '',
};

export function AdmisionForm() {
    const [formData, setFormData] = useState<FormState>(initialFormState);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const validateForm = (): boolean => {
        const result = AdmissionRequestCreateSchema.safeParse(formData);

        if (!result.success) {
            const newErrors: Record<string, string> = {};
            result.error.issues.forEach((issue) => {
                const field = issue.path[0] as string;
                newErrors[field] = issue.message;
            });
            setErrors(newErrors);
            return false;
        }

        setErrors({});
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            // Simulate API call - In production, this would call the admissionsController
            await new Promise((resolve) => setTimeout(resolve, 1500));

            // For demo, just show success
            setSubmitStatus('success');
            setFormData(initialFormState);
        } catch {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitStatus === 'success') {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 rounded-3xl p-8 text-center"
            >
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">
                    ¡Solicitud Enviada!
                </h3>
                <p className="text-gray-300 mb-6">
                    Gracias por tu interés en nuestro colegio. Nos pondremos en contacto
                    contigo a la brevedad posible.
                </p>
                <button
                    onClick={() => setSubmitStatus('idle')}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors"
                >
                    Enviar otra solicitud
                </button>
            </motion.div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Parent Name */}
            <div>
                <label htmlFor="parent_name" className="block text-sm font-medium text-gray-300 mb-2">
                    Nombre del padre/madre/tutor *
                </label>
                <input
                    type="text"
                    id="parent_name"
                    name="parent_name"
                    value={formData.parent_name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-all ${errors.parent_name ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                        }`}
                    placeholder="Ingrese su nombre completo"
                />
                {errors.parent_name && (
                    <p className="mt-1 text-sm text-red-400">{errors.parent_name}</p>
                )}
            </div>

            {/* Email & Phone Row */}
            <div className="grid sm:grid-cols-2 gap-5">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Correo electrónico *
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-all ${errors.email ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                            }`}
                        placeholder="correo@ejemplo.com"
                    />
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                        Teléfono *
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-all ${errors.phone ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                            }`}
                        placeholder="+51 999 999 999"
                    />
                    {errors.phone && (
                        <p className="mt-1 text-sm text-red-400">{errors.phone}</p>
                    )}
                </div>
            </div>

            {/* Student Name */}
            <div>
                <label htmlFor="student_name" className="block text-sm font-medium text-gray-300 mb-2">
                    Nombre del estudiante *
                </label>
                <input
                    type="text"
                    id="student_name"
                    name="student_name"
                    value={formData.student_name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-all ${errors.student_name ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                        }`}
                    placeholder="Nombre completo del estudiante"
                />
                {errors.student_name && (
                    <p className="mt-1 text-sm text-red-400">{errors.student_name}</p>
                )}
            </div>

            {/* Grades Row */}
            <div className="grid sm:grid-cols-2 gap-5">
                <div>
                    <label htmlFor="current_grade" className="block text-sm font-medium text-gray-300 mb-2">
                        Grado actual *
                    </label>
                    <select
                        id="current_grade"
                        name="current_grade"
                        value={formData.current_grade}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-all appearance-none cursor-pointer ${errors.current_grade ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                            } ${!formData.current_grade && 'text-gray-500'}`}
                    >
                        <option value="" className="bg-navy-900">Seleccione el grado</option>
                        {GRADE_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value} className="bg-navy-900">
                                {option.label}
                            </option>
                        ))}
                    </select>
                    {errors.current_grade && (
                        <p className="mt-1 text-sm text-red-400">{errors.current_grade}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="desired_grade" className="block text-sm font-medium text-gray-300 mb-2">
                        Grado al que postula *
                    </label>
                    <select
                        id="desired_grade"
                        name="desired_grade"
                        value={formData.desired_grade}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-all appearance-none cursor-pointer ${errors.desired_grade ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                            } ${!formData.desired_grade && 'text-gray-500'}`}
                    >
                        <option value="" className="bg-navy-900">Seleccione el grado</option>
                        {GRADE_OPTIONS.slice(1).map((option) => (
                            <option key={option.value} value={option.value} className="bg-navy-900">
                                {option.label}
                            </option>
                        ))}
                    </select>
                    {errors.desired_grade && (
                        <p className="mt-1 text-sm text-red-400">{errors.desired_grade}</p>
                    )}
                </div>
            </div>

            {/* Message */}
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Mensaje (opcional)
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 hover:border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-all resize-none"
                    placeholder="¿Tiene alguna pregunta o comentario adicional?"
                />
            </div>

            {/* Error Message */}
            {submitStatus === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                    Ocurrió un error al enviar la solicitud. Por favor, intente nuevamente.
                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gold-500 hover:bg-gold-400 disabled:bg-gold-500/50 disabled:cursor-not-allowed text-navy-950 font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
            >
                {isSubmitting ? (
                    <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Enviando...
                    </>
                ) : (
                    <>
                        Enviar Solicitud
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </>
                )}
            </button>

            <p className="text-center text-gray-500 text-sm">
                Al enviar este formulario, acepta nuestra{' '}
                <a href="#" className="text-gold-400 hover:underline">
                    política de privacidad
                </a>
                .
            </p>
        </form>
    );
}
