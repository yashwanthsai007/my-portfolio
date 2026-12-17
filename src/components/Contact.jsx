import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CONTACT, PROFILE } from '../data/portfolioData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const buildFormattedMessage = ({ firstName, lastName, email, message }) =>
  `Name: ${firstName.trim()} ${lastName.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`;

const buildGmailComposeUrl = (data) => {
  const subject = encodeURIComponent(
    `Portfolio Inquiry from ${data.firstName.trim()} ${data.lastName.trim()}`
  );
  const body = encodeURIComponent(buildFormattedMessage(data));
  return `${CONTACT.gmailComposeUrl}&su=${subject}&body=${body}`;
};

const buildMailtoUrl = (data) => {
  const subject = encodeURIComponent(
    `Portfolio Inquiry from ${data.firstName.trim()} ${data.lastName.trim()}`
  );
  const body = encodeURIComponent(buildFormattedMessage(data));
  return `${CONTACT.mailtoUrl}?subject=${subject}&body=${body}`;
};

const Contact = () => {
  const sectionRef = useRef(null);
  const [copiedId, setCopiedId] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    permission: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '16%']);

  const handleCopy = async (id, value) => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    }
  };

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setFormData((prev) => ({
      ...prev,
      [id]: nextValue,
    }));
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.firstName.trim()) {
      nextErrors.firstName = 'Please enter your first name.';
    }
    if (!formData.lastName.trim()) {
      nextErrors.lastName = 'Please enter your last name.';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters in your message.';
    }
    if (!formData.permission) {
      nextErrors.permission = 'Please confirm permission to reply to your email.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
    const snapshot = { ...formData };
    const gmailUrl = buildGmailComposeUrl(snapshot);
    const mailtoUrl = buildMailtoUrl(snapshot);
    const plainText = buildFormattedMessage(snapshot);

    if (endpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: `${snapshot.firstName.trim()} ${snapshot.lastName.trim()}`,
            firstName: snapshot.firstName.trim(),
            lastName: snapshot.lastName.trim(),
            email: snapshot.email.trim(),
            message: snapshot.message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error('Failed to send message via endpoint.');
        }

        setSubmissionState({
          mode: 'endpoint',
          gmailUrl,
          mailtoUrl,
          plainText,
          senderName: snapshot.firstName.trim(),
        });
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          message: '',
          permission: false,
        });
      } catch {
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        setSubmissionState({
          mode: 'fallback',
          gmailUrl,
          mailtoUrl,
          plainText,
          senderName: snapshot.firstName.trim(),
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // No endpoint configured: open pre-filled Gmail Compose in a new tab
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    setSubmissionState({
      mode: 'gmail',
      gmailUrl,
      mailtoUrl,
      plainText,
      senderName: snapshot.firstName.trim(),
    });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-[#050505] w-full relative overflow-hidden pt-24 sm:pt-28 pb-20 px-5 sm:px-8 md:px-12 border-t border-slate-900"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[180px] pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.14), transparent 70%)' }}
      />

      {/* Parallax Watermark */}
      <motion.div
        style={{ y }}
        className="absolute top-0 left-0 w-full flex justify-center overflow-hidden pointer-events-none z-0 pt-10 opacity-[0.04]"
      >
        <h2
          className="text-[24vw] leading-[0.8] font-black text-sky-400 uppercase tracking-tighter select-none"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          CONTACT
        </h2>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1017] border border-blue-500/35 text-[11px] font-mono uppercase tracking-widest text-slate-200">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
            <span className="text-sky-400 font-bold">08 // CONNECT</span>
            <span className="text-slate-600">|</span>
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Let&apos;s Collaborate &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600">
              Build Together.
            </span>
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl font-light">
            Reach out directly via Gmail, phone, LinkedIn, or GitHub for engineering internships, CAD design collaborations, or project discussions.
          </p>
        </div>

        {/* Direct Clickable Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Email Card (Opens Gmail Compose + Mail App + Copy) */}
          <div className="rounded-2xl bg-[#0D1016]/95 border border-slate-800 hover:border-blue-500/60 transition-all p-5 flex flex-col justify-between gap-4 shadow-xl">
            <a
              href={CONTACT.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400 font-bold">
                  Email (Gmail)
                </span>
                <span className="text-xs text-slate-400 group-hover:text-sky-400 transition-colors">
                  &#8599;
                </span>
              </div>
              <p className="text-sm font-semibold text-white break-all group-hover:text-sky-300 transition-colors">
                {CONTACT.email}
              </p>
              <p className="text-[11px] text-slate-400">
                Opens Gmail Compose in a new tab
              </p>
            </a>

            <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
              <a
                href={CONTACT.mailtoUrl}
                className="flex-1 text-center px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-mono text-slate-200 transition-colors"
              >
                Mail App
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', CONTACT.email)}
                className="flex-1 px-2.5 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600 border border-blue-500/30 text-[11px] font-mono text-sky-300 hover:text-white transition-colors cursor-pointer"
              >
                {copiedId === 'email' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Phone Card */}
          <div className="rounded-2xl bg-[#0D1016]/95 border border-slate-800 hover:border-blue-500/60 transition-all p-5 flex flex-col justify-between gap-4 shadow-xl">
            <a href={CONTACT.phoneHref} className="group block space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400 font-bold">
                  Phone
                </span>
                <span className="text-xs text-slate-400 group-hover:text-sky-400 transition-colors">
                  &#8599;
                </span>
              </div>
              <p className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">
                {CONTACT.phone}
              </p>
              <p className="text-[11px] text-slate-400">
                Direct call ({PROFILE.homeLocation})
              </p>
            </a>

            <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
              <button
                type="button"
                onClick={() => handleCopy('phone', CONTACT.phone)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600 border border-blue-500/30 text-[11px] font-mono text-sky-300 hover:text-white transition-colors cursor-pointer"
              >
                {copiedId === 'phone' ? 'Copied!' : 'Copy Phone'}
              </button>
            </div>
          </div>

          {/* LinkedIn Card */}
          <div className="rounded-2xl bg-[#0D1016]/95 border border-slate-800 hover:border-blue-500/60 transition-all p-5 flex flex-col justify-between gap-4 shadow-xl">
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group block space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400 font-bold">
                  LinkedIn
                </span>
                <span className="text-xs text-slate-400 group-hover:text-sky-400 transition-colors">
                  &#8599;
                </span>
              </div>
              <p className="text-sm font-semibold text-white break-all group-hover:text-sky-300 transition-colors">
                {CONTACT.linkedinHandle}
              </p>
              <p className="text-[11px] text-slate-400">
                Connect &amp; view academic profile
              </p>
            </a>

            <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
              <button
                type="button"
                onClick={() => handleCopy('linkedin', CONTACT.linkedin)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600 border border-blue-500/30 text-[11px] font-mono text-sky-300 hover:text-white transition-colors cursor-pointer"
              >
                {copiedId === 'linkedin' ? 'Copied!' : 'Copy LinkedIn URL'}
              </button>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="rounded-2xl bg-[#0D1016]/95 border border-slate-800 hover:border-blue-500/60 transition-all p-5 flex flex-col justify-between gap-4 shadow-xl">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group block space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400 font-bold">
                  GitHub
                </span>
                <span className="text-xs text-slate-400 group-hover:text-sky-400 transition-colors">
                  &#8599;
                </span>
              </div>
              <p className="text-sm font-semibold text-white break-all group-hover:text-sky-300 transition-colors">
                {CONTACT.githubHandle}
              </p>
              <p className="text-[11px] text-slate-400">
                Repositories &amp; technical builds
              </p>
            </a>

            <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
              <button
                type="button"
                onClick={() => handleCopy('github', CONTACT.github)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600 border border-blue-500/30 text-[11px] font-mono text-sky-300 hover:text-white transition-colors cursor-pointer"
              >
                {copiedId === 'github' ? 'Copied!' : 'Copy GitHub URL'}
              </button>
            </div>
          </div>
        </div>

        {/* Clean Contact Form (NO warning/status banners above form) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-[#0D1016]/95 backdrop-blur-2xl border border-slate-800/90 p-7 sm:p-12 text-white rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.9)] relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent" />

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-10 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Left Column Inputs */}
              <div className="flex flex-col gap-7">
                <div>
                  <label htmlFor="firstName" className="block text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Your first name"
                    className="w-full bg-transparent border-b border-slate-700 pb-2.5 text-base focus:outline-none focus:border-sky-400 transition-colors placeholder-slate-600 text-white"
                  />
                  {errors.firstName && (
                    <p className="mt-1.5 text-xs text-sky-400 font-mono">{errors.firstName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Your last name"
                    className="w-full bg-transparent border-b border-slate-700 pb-2.5 text-base focus:outline-none focus:border-sky-400 transition-colors placeholder-slate-600 text-white"
                  />
                  {errors.lastName && (
                    <p className="mt-1.5 text-xs text-sky-400 font-mono">{errors.lastName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-b border-slate-700 pb-2.5 text-base focus:outline-none focus:border-sky-400 transition-colors placeholder-slate-600 text-white"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-sky-400 font-mono">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Right Column Message */}
              <div className="flex flex-col">
                <label htmlFor="message" className="block text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share project details, internship opportunities, or questions..."
                  className="w-full flex-1 min-h-[175px] bg-slate-900/50 border border-slate-800 rounded-2xl p-4 text-base focus:outline-none focus:border-sky-400 transition-colors placeholder-slate-600 resize-none text-white"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-sky-400 font-mono">{errors.message}</p>
                )}
              </div>
            </div>

            {/* Consent & Submit */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-6 border-t border-slate-800/80">
              <div className="space-y-1.5">
                <div className="flex items-start gap-3 text-sm text-slate-300">
                  <input
                    type="checkbox"
                    id="permission"
                    checked={formData.permission}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 rounded border-slate-600 bg-slate-900 cursor-pointer accent-blue-600"
                  />
                  <label htmlFor="permission" className="cursor-pointer leading-snug">
                    I give permission to contact me back at this email address.
                  </label>
                </div>
                {errors.permission && (
                  <p className="text-xs text-sky-400 font-mono pl-7">{errors.permission}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-70 text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all duration-200 shadow-[0_0_24px_rgba(37,99,235,0.45)] hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>

            {/* Post-Submit Quick Fallback Actions */}
            {submissionState && (
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-blue-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono uppercase tracking-wider text-sky-400 font-bold">
                    {submissionState.mode === 'endpoint'
                      ? `Thank you, ${submissionState.senderName}! Your message was sent.`
                      : `Prepared for ${submissionState.senderName} — Gmail Compose opened`}
                  </p>
                  <p className="text-xs text-slate-300">
                    {submissionState.mode === 'endpoint'
                      ? 'You can also follow up directly using any option below.'
                      : 'If a popup blocker prevented the new tab, use the quick actions below.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={submissionState.gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold transition-colors"
                  >
                    Open in Gmail
                  </a>
                  <a
                    href={submissionState.mailtoUrl}
                    className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-mono transition-colors"
                  >
                    Device Mail App
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('msg-text', submissionState.plainText)}
                    className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300 text-xs font-mono transition-colors cursor-pointer"
                  >
                    {copiedId === 'msg-text' ? 'Message Copied!' : 'Copy Message Text'}
                  </button>
                </div>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
