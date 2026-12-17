import React, { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const TARGET_EMAIL = 'bouzoumita.aya@gmail.com';
const EMAILJS_SERVICE_ID = 'service_kshkwhk';
const EMAILJS_TEMPLATE_ID = 'template_28wffih';
const EMAILJS_PUBLIC_KEY = 'zxkK6oSZbr7d9pcPe';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            title: `Message Portfolio de ${formData.name}`,
            name: formData.name,
            email: formData.email,
            message: formData.message,
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Échec de l'envoi du message.");
      }

      if (isSupabaseConfigured && supabase) {
        await supabase.from('messages').insert({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        });
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err?.message ||
          "Une erreur est survenue lors de l'envoi. Vous pouvez m'écrire directement par email."
      );
    }
  };

  return (
    <section
      id="contact"
      className="py-24 relative bg-slate-100/70 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800/60 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium mb-4 shadow-sm dark:shadow-none">
            <Mail className="w-3.5 h-3.5" />
            <span>PRENDRE CONTACT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Envie de collaborer ou <span className="gradient-text">d'échanger ?</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            N'hésitez pas à m'envoyer un message pour toute opportunité de stage, projet IA/Fullstack ou collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Direct Channels */}
          <div className="md:col-span-5 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Canaux Directs
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                Vous pouvez me joindre directement par email, LinkedIn, GitHub ou via le formulaire.
              </p>

              <div className="space-y-4">
                <a
                  href={`mailto:${TARGET_EMAIL}`}
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/60 transition-colors"
                >
                  <Mail className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400">Email</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {TARGET_EMAIL}
                    </div>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/aya-bouzommita/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/60 transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">LinkedIn</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      /in/aya-bouzommita
                    </div>
                  </div>
                </a>

                <a
                  href="https://github.com/AyaBouzommita"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/60 transition-colors"
                >
                  <Github className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">GitHub</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      @AyaBouzommita
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                  <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Disponibilité</div>
                    <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      Ouverte aux opportunités
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-6">
              Réponse rapide sous 24 à 48 heures.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none space-y-5"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
              >
                Votre Nom
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Ex: Sarah Martin"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
              >
                Votre Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="sarah@example.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Bonjour Aya, j'ai vu vos projets IA & Fullstack..."
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none"
              />
            </div>

            {status === 'success' && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  Votre message a bien été envoyé à <strong>{TARGET_EMAIL}</strong>. Merci !
                </span>
              </div>
            )}

            {status === 'error' && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs sm:text-sm">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p>{errorMsg}</p>
                  <a
                    href={`mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
                      `Contact Portfolio - ${formData.name || 'Visiteur'}`
                    )}&body=${encodeURIComponent(formData.message)}`}
                    className="underline font-semibold mt-1 inline-block"
                  >
                    Ouvrir dans votre client mail ({TARGET_EMAIL})
                  </a>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20 transition-all"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Envoi en cours...</span>
                </>
              ) : status === 'success' ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Message envoyé avec succès !</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Envoyer le message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
