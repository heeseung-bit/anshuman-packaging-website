export default function ContactForm() {
  return (
     <section id="contact-form" className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-10 text-slate-900">
          Request a Quote
        </h2>

        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="space-y-4"
        >

          <input
            type="hidden"
            name="access_key"
            value="3a4cc8d8-cb3f-4944-8205-2b25180f798c"
          />

          <input
            type="text"
            name="name"
            placeholder="Name"
            required
            className="w-full border p-3 rounded-lg text-slate-900 placeholder:text-slate-400"
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            className="w-full border p-3 rounded-lg text-slate-900 placeholder:text-slate-400"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            required
            className="w-full border p-3 rounded-lg text-slate-900 placeholder:text-slate-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
           className="w-full border p-3 rounded-lg text-slate-900 placeholder:text-slate-400"
          />

          <select
            name="product"
            className="w-full border p-3 rounded-lg text-slate-900 placeholder:text-slate-400"
          >
            <option>EPE Foam Packaging</option>
            <option>Custom Foam Packaging</option>
            <option>Thermocol Packaging</option>
          </select>

          <textarea
            name="message"
            placeholder="Describe your packaging requirement..."
            rows={5}
            className="w-full border p-3 rounded-lg text-slate-900 placeholder:text-slate-400"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
          >
            Submit Inquiry
          </button>

        </form>

      </div>
    </section>
  );
}