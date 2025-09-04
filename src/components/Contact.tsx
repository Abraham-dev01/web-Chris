import React, { useState } from "react";

type FormData = {
  name: string;
  email: string;
  message: string;
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  // Cambios de inputs (input o textarea)
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Envío del formulario
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 px-4 bg-primary-600 text-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-xl max-w-3xl mx-auto">
            Have a project in mind? Want to learn more about our services? Reach
            out to us.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Formulario */}
          <div className="md:w-1/2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-primary-500 border border-primary-400 text-white placeholder-primary-200"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-primary-500 border border-primary-400 text-white placeholder-primary-200"
                  placeholder="Your email"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full p-3 rounded-lg bg-primary-500 border border-primary-400 text-white placeholder-primary-200"
                  placeholder="Your message"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-white text-primary-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Info de contacto */}
          <div className="md:w-1/2">
            <div className="bg-primary-500 p-8 rounded-xl h-full">
              <h3 className="text-2xl font-semibold mb-6">
                Contact Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="mr-4 text-xl">📍</div>
                  <div>
                    <h4 className="font-medium">Address</h4>
                    <p>123 Tech Street, Digital City</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="mr-4 text-xl">📧</div>
                  <div>
                    <h4 className="font-medium">Email</h4>
                    <p>hello@kio.tech</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="mr-4 text-xl">📞</div>
                  <div>
                    <h4 className="font-medium">Phone</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
