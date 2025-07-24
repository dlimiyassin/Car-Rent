const Contact = () => (
  <div className="max-w-xl mx-auto py-8">
    <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
    <form className="bg-white rounded shadow p-6 flex flex-col gap-4">
      <input className="border p-2 rounded" placeholder="Full Name" />
      <input className="border p-2 rounded" placeholder="Email" />
      <textarea className="border p-2 rounded" placeholder="Your message..." rows={4} />
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
    </form>
  </div>
);

export default Contact; 