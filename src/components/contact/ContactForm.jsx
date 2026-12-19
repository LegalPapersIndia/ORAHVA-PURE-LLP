import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { products } from "../../data/productsData";
import { getWhatsAppLink } from "../../config/siteConfig";

const initialForm = { name: "", phone: "", product: "", message: "" };

const fieldClass =
  "w-full rounded-xl border border-blush-200 bg-cream-50 px-4 py-3.5 text-sm text-berry-700 placeholder:text-berry-700/40 outline-none transition-all duration-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-400/30";

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s|-|\+91/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit mobile number";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const lines = [
      "Hello Orahva Pure,",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.product ? `Interested in: ${form.product}` : null,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ].filter((line) => line !== null);

    window.open(getWhatsAppLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setForm(initialForm);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8 }}
      className="rounded-3xl border border-blush-100 bg-cream-50 p-6 shadow-soft sm:p-9"
    >
      <h2 className="text-3xl font-semibold sm:text-4xl">Send Us a Message</h2>
      <p className="mt-2 text-sm leading-relaxed text-berry-700/70">
        Fill in your details and we will continue the conversation on WhatsApp.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-berry-600">
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className={fieldClass}
          />
          {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-berry-600">
            Mobile Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            className={fieldClass}
          />
          {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="product" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-berry-600">
            Interested In
          </label>
          <select
            id="product"
            name="product"
            value={form.product}
            onChange={handleChange}
            className={fieldClass}
          >
            <option value="">Select a powder (optional)</option>
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-berry-600">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us what you need, e.g. quantity or any question"
            className={`${fieldClass} resize-none`}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-berry-600 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-cream-50 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-berry-700 hover:shadow-soft sm:w-auto"
      >
        <MessageCircle size={18} />
        Send on WhatsApp
      </button>
    </motion.form>
  );
}