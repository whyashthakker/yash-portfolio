import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Chat } from "@/components/ui/chat";

// Mario-themed icons for expertise
const CoreExpertise = [
  { title: "Generative AI", icon: "🤖" },
  { title: "Product Strategy", icon: "📊" },
  { title: "SaaS Development", icon: "💻" },
  { title: "AI Consulting", icon: "🔍" },
  { title: "Technical Leadership", icon: "👥" },
  { title: "Educational Design", icon: "📚" },
];

const Products = [
  {
    name: "olly.social",
    description: "AI-powered social media extension for enhanced productivity",
    stats: ["25K+ Users", "5K+ Paid"],
  },
  {
    name: "snapy.ai",
    description: "AI-powered content creation and automation platform",
    stats: ["35K+ Users"],
  },
  {
    name: "Explainx.ai",
    description: "AI solutions for real-world business challenges",
  },
  {
    name: "Revns.com",
    description: "Innovative AI technology platform",
  },
];

export default function Home() {
  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/goyashy/",
      icon: "🔗"
    },
    {
      name: "X",
      url: "https://x.com/goyashy",
      icon: "🐦"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <main className="space-y-16 max-w-5xl mx-auto">
        {/* Hero Section */}
        <section className="text-center space-y-8 py-16 glass-effect rounded-2xl relative overflow-hidden">
          <div className="flex justify-center mb-8">
            <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500/20 glass-effect">
              <Image
                src="/yash.png"
                alt="Yash Thakker"
                fill
                style={{ objectFit: 'cover' }}
                priority
                className="hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
            Yash Thakker
          </h1>
          <p className="text-2xl text-gray-600 font-light">
            AI Instructor & Product Leader
          </p>
          <div className="mt-8">
            <div className="floating-element inline-block bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-full px-6 py-2">
              <p className="text-blue-600 font-semibold">✨ 12+ Years of Innovation ✨</p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <Card className="p-8 glass-effect rounded-2xl">
          <h2 className="text-3xl font-bold text-blue-600 mb-6">About Me</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              A distinguished expert in the Generative AI industry with over 12 years of experience in building AI products and leading technical teams. Based in Mumbai, I've made significant contributions to AI education and entrepreneurship, reaching over 120,000 students worldwide.
            </p>
            <p>
              As the founder of AISOLO Technologies, I'm driving innovation through AI-powered solutions. My expertise spans product strategy, SaaS development, and AI consulting, helping businesses leverage cutting-edge technology for real-world applications.
            </p>
            <p>
              MBA graduate from SIMSREE and holding a bachelor's degree in Information Technology, I combine technical expertise with business acumen to deliver impactful solutions.
            </p>
          </div>
        </Card>

        {/* Core Expertise */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {CoreExpertise.map((skill) => (
            <Card key={skill.title} className="p-6 text-center card-hover rounded-xl">
              <div className="text-4xl mb-4">{skill.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800">{skill.title}</h3>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center stat-card rounded-xl">
            <h3 className="text-lg font-semibold text-blue-600 mb-2">TOTAL STUDENTS</h3>
            <p className="text-4xl font-bold text-gray-800 floating-element">120,000+</p>
          </Card>
          <Card className="p-6 text-center stat-card rounded-xl">
            <h3 className="text-lg font-semibold text-blue-600 mb-2">UDEMY</h3>
            <p className="text-4xl font-bold text-gray-800 floating-element">90,000+</p>
          </Card>
          <Card className="p-6 text-center stat-card rounded-xl">
            <h3 className="text-lg font-semibold text-blue-600 mb-2">YOUTUBE</h3>
            <p className="text-4xl font-bold text-gray-800 floating-element">11,000+</p>
          </Card>
        </div>

        {/* Products Section */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-blue-600 text-center">Products Built</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Products.map((product) => (
              <Card key={product.name} className="p-8 card-hover rounded-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{product.name}</h3>
                <p className="text-gray-600 mb-6">{product.description}</p>
                {product.stats && (
                  <div className="flex flex-wrap gap-3">
                    {product.stats.map((stat, index) => (
                      <span key={index} className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-1.5 rounded-full text-sm font-medium">
                        {stat}
                      </span>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6">
          {socialLinks.map((link) => (
            <HoverCard key={link.name}>
              <HoverCardTrigger asChild>
                <Button
                  className="modern-button px-6 py-2 rounded-full text-base"
                  asChild
                >
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.icon} {link.name}
                  </a>
                </Button>
              </HoverCardTrigger>
              <HoverCardContent className="glass-effect">
                <p className="text-gray-600">Connect with me on {link.name}</p>
              </HoverCardContent>
            </HoverCard>
          ))}
        </div>
      </main>
      {/* Chat Component */}
      <div className="fixed bottom-4 right-4 z-50">
        <Chat />
      </div>
    </div>
  );
}