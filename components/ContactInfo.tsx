export default function ContactInfo() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-8 rounded-2xl shadow-md text-center">
            <h3 className="text-xl font-bold text-blue-900 mb-4">
               Address
            </h3>

            <p className="text-gray-700">
              Shivram Nagar, Opp. Ganpati Karkhana,
              Near Narmada Garden,
              Pimple Gurav,
              Pune - 411061
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md text-center">
            <h3 className="text-xl font-bold text-blue-900 mb-4">
               Phone
            </h3>

            <p className="text-gray-700">
              +91 9850856457
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md text-center">
            <h3 className="text-xl font-bold text-blue-900 mb-4">
               Email
            </h3>

           <p className="text-gray-700">
  anshumanpackagingsolutions@gmail.com
</p>
          </div>

        </div>

      </div>
    </section>
  );
}