import { useState } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Residential Interiors');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#222222]/75 p-4 backdrop-blur-sm"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      <div
        className="relative w-full max-w-lg border border-[#D8C8B5]/60 bg-[#F7F5F0] p-7 shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-5 right-5 p-1.5 text-[#222222]/60 transition-colors hover:text-[#222222] cursor-pointer"
          aria-label="Close consultation modal"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B69A70]">
              Private Studio Consultation
            </p>
            <h2
              id="consultation-modal-title"
              className="font-serif mt-2 text-2xl font-medium text-[#222222] sm:text-3xl"
            >
              Discuss Your Space With Us
            </h2>
            <p className="mt-2 text-sm font-light text-[#222222]/75">
              Share your project details below and our design team will arrange a tailored
              consultation.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/75">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border border-[#D8C8B5] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/75">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[#D8C8B5] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70]"
                  />
                </div>
                <div>
                  <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/75">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full border border-[#D8C8B5] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70]"
                  />
                </div>
              </div>

              <div>
                <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/75">
                  Project Category
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full border border-[#D8C8B5] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70]"
                >
                  <option>Residential Interiors</option>
                  <option>Commercial Interiors</option>
                  <option>Modular Kitchens</option>
                  <option>Renovation &amp; Turnkey Solutions</option>
                  <option>Space Planning &amp; 3D Visualisation</option>
                </select>
              </div>

              <div>
                <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/75">
                  Brief Vision / Location
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us briefly about your property, style preferences, or timeline..."
                  className="w-full resize-none border border-[#D8C8B5] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70]"
                />
              </div>

              <button
                type="submit"
                className="font-nav w-full bg-[#222222] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#B69A70] hover:text-white cursor-pointer"
              >
                Request Consultation
              </button>

              <div className="pt-1 text-center">
                <Link
                  to="/contact"
                  onClick={resetAndClose}
                  className="font-nav inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#222222]/70 underline-offset-4 hover:text-[#B69A70] hover:underline"
                >
                  <span>Or visit our full Contact Page</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#B69A70]" />
            <h3 className="font-serif mt-4 text-2xl font-medium text-[#222222]">
              Consultation Request Received
            </h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-[#222222]/75">
              Thank you, <span className="font-medium text-[#222222]">{name}</span>. This
              demonstration preview has captured your inquiry for{' '}
              <span className="font-medium text-[#222222]">{serviceType}</span>. Once live studio
              routing is connected, our team will reach out to schedule your session.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="font-nav mt-7 bg-[#222222] px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#B69A70] cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
