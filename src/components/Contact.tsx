'use client'

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin } from 'lucide-react';
import { FaTelegramPlane } from 'react-icons/fa';

export default function Contact() {
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    setSuccessMessage('');
    setErrorMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
        }),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your message.');
      }

      setSuccessMessage('Your message has been sent.');
      form.reset();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to send your message. Please try again.',
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <motion.section
      id="contact"
      className="py-24 px-6 bg-gradient-to-b from-gray-50 via-white to-gray-50 text-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="mb-4 text-4xl font-bold text-gray-800 sm:text-5xl">Get In Touch</h2>
        <p className="text-lg text-gray-600 mb-10">I&apos;d love to hear about your project or idea!</p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 text-gray-700">
          <div className="flex items-center gap-2 text-gray-700">
            <Phone size={20} /> <span>+251 948 837 169</span>
          </div>
          <div className="flex max-w-full items-center gap-2 text-gray-700">
            <Mail size={20} className="shrink-0" />
            <span className="break-all">eyobabebe721@gmail.com</span>
          </div>
        </div>

        <div className="flex justify-center gap-6 mb-12 text-gray-600 text-xl">
          <a
            href="https://github.com/eyobiabebe"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 hover:scale-110 transition-all duration-300"
          >
            <Github size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/eyob-abebe-42b4b3311"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 hover:scale-110 transition-all duration-300"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="https://t.me/eyobi_dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 hover:scale-110 transition-all duration-300"
          >
            <FaTelegramPlane size={24} />
          </a>
        </div>

        <form onSubmit={sendEmail} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition duration-200"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition duration-200"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition duration-200"
            required
          ></textarea>
          <motion.button
            type="submit"
            whileTap={{ scale: 0.95 }}
            disabled={isSending}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending ? 'Sending...' : 'Send Message'}
          </motion.button>

          {successMessage && <p className="text-green-600 mt-2">{successMessage}</p>}
          {errorMessage && <p className="text-red-600 mt-2">{errorMessage}</p>}
        </form>
      </div>
    </motion.section>
  );
}
