export default function About() {
  return (
    <section
      id="about"
      className="py-20 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12"
    >
      {/* Left Content */}
      <div>
        <h3 className="text-3xl font-bold text-white mb-4">About Me</h3>

        <p className="text-gray-400 leading-relaxed mb-4">
          I am a results-driven <strong>Digital Marketer</strong> with a strong foundation in
          <strong> web development</strong>, focused on helping brands grow their online presence,
          generate quality leads, and improve conversions. I specialize in
          <strong> SEO optimization, social media marketing, content strategy, analytics, and
          performance marketing</strong>, creating data-backed strategies that deliver measurable
          business growth.
        </p>

        <p className="text-gray-400 leading-relaxed">
          Alongside digital marketing, I leverage my background as a <strong>Developer</strong> to
          build and optimize fast, responsive, and conversion-focused websites using
          <strong> React, Tailwind CSS, Node.js, and modern web technologies</strong>. This unique
          combination allows me to improve <strong>website performance, user experience, technical
          SEO, page speed, and tracking implementation</strong>, ensuring marketing campaigns
          perform at their best.
        </p>
      </div>

      {/* Right Content – Skills */}
      <div className="bg-gray-900 p-8 rounded-2xl">
        <ul className="space-y-3 text-gray-400">
          <li>✔ SEO (On-Page, Technical & Keyword Research)</li>
          <li>✔ Social Media Marketing & Brand Growth</li>
          <li>✔ Google Analytics, Search Console & Tracking</li>
          <li>✔ Content Strategy & Conversion Optimization</li>
          <li>✔ Performance Marketing & Funnel Optimization</li>
          <li>✔ Website Optimization & Technical SEO</li>
          <li>✔ React & Modern Web Development</li>
          <li>✔ Freelance & Client-Based Digital Projects</li>
        </ul>
      </div>
    </section>
  );
}
