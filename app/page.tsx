import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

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
    <div className="container mx-auto px-4 py-8 relative z-10">
      <main className="space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-6 py-12 bg-white rounded-xl mario-shadow relative overflow-hidden">
          <div className="flex justify-center mb-6">
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-[#E52521] mario-shadow">
              <Image
                src="/yash.png"
                alt="Yash Thakker"
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>
          </div>
          <h1 className="font-press-start text-4xl md:text-5xl text-[#E52521]">
            YASH THAKKER
          </h1>
          <p className="font-geist text-xl text-gray-700">
            AI Instructor & Product Leader
          </p>
          <div className="mt-8 space-y-2">
            <div className="mario-coin inline-block">
              <p className="font-press-start text-sm text-[#E52521]">⭐ LEVEL 12 ⭐</p>
            </div>
            <p className="font-press-start text-xs text-gray-600">12+ Years Experience</p>
          </div>
        </section>

        {/* About Section */}
        <Card className="p-6 bg-white rounded-xl mario-shadow">
          <h2 className="font-press-start text-2xl text-[#E52521] mb-4">ABOUT ME</h2>
          <div className="font-geist space-y-4 text-gray-700">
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
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {CoreExpertise.map((skill) => (
            <Card key={skill.title} className="p-4 text-center bg-white rounded-xl mario-shadow hover:transform hover:scale-105 transition-transform">
              <div className="text-3xl mb-2">{skill.icon}</div>
              <h3 className="font-press-start text-sm text-[#E52521]">{skill.title}</h3>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4 text-center bg-white rounded-xl mario-shadow">
            <h3 className="font-press-start text-sm text-[#E52521]">TOTAL STUDENTS</h3>
            <p className="font-geist text-3xl text-gray-800 mario-coin">120,000+</p>
          </Card>
          <Card className="p-4 text-center bg-white rounded-xl mario-shadow">
            <h3 className="font-press-start text-sm text-[#E52521]">UDEMY</h3>
            <p className="font-geist text-3xl text-gray-800 mario-coin">90,000+</p>
          </Card>
          <Card className="p-4 text-center bg-white rounded-xl mario-shadow">
            <h3 className="font-press-start text-sm text-[#E52521]">YOUTUBE</h3>
            <p className="font-geist text-3xl text-gray-800 mario-coin">11,000+</p>
          </Card>
        </div>

        {/* Products Section */}
        <div className="space-y-6">
          <h2 className="font-press-start text-2xl text-[#E52521] text-center">PRODUCTS BUILT</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Products.map((product) => (
              <Card key={product.name} className="p-6 bg-white rounded-xl mario-shadow hover:transform hover:scale-105 transition-transform">
                <h3 className="font-press-start text-xl text-[#E52521] mb-2">{product.name}</h3>
                <p className="font-geist text-gray-700 mb-4">{product.description}</p>
                {product.stats && (
                  <div className="flex gap-4">
                    {product.stats.map((stat, index) => (
                      <span key={index} className="bg-[#E52521] text-white px-3 py-1 rounded-full text-sm font-press-start">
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
        <div className="flex justify-center gap-4">
          {socialLinks.map((link) => (
            <HoverCard key={link.name}>
              <HoverCardTrigger asChild>
                <Button
                  variant="outline"
                  className="mario-button bg-[#E52521] hover:bg-[#C41E3A] text-white transition-all duration-300 font-press-start mario-shadow"
                  asChild
                >
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.icon} {link.name}
                  </a>
                </Button>
              </HoverCardTrigger>
              <HoverCardContent className="bg-white mario-shadow">
                <p className="font-geist text-gray-700">Connect with me on {link.name}</p>
              </HoverCardContent>
            </HoverCard>
          ))}
        </div>
      </main>
    </div>
  );
}