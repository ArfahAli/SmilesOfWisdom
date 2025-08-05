'use client'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Instagram, Mail, Heart, Sparkles, Users, BookOpen } from "lucide-react"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { useState } from "react"

import Link from "next/link"

 const post = [
  { image: "../Post-1.jpg" },
  { image: "../Post-2.jpg" },
  { image: "../Post-3.jpg" },
  { image: "../Post-4.jpg" },
  { image: "../Post-5.jpg" },
  { image: "../Post-6.jpg" },
  { image: "../Post-7.jpg" },
  { image: "../Post-8.jpg" }
]

const Brands = [
  { name: "Colgate", image: "../colgate.png" },
  { name: "Quip", image: "../quip.png" },
  { name: "SmileDirectClub", image: "../smiledirectclub.png" },
  { name: "Hello Products", image: "../hello-products.png" },
  { name: "ScrubPro", image: "../scrubpro.png" },
  { name: "CeraVe", image: "../cerave.png" },
  { name: "Ritual", image: "../ritual.png" },
  { name: "Canva", image: "../canva.png" },
]


export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50">
      {/* Navigation */}
     <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-rose-100">
  <div className="container mx-auto px-6 py-4">
    <div className="flex items-center justify-between">
      <div className="text-2xl font-serif font-bold text-rose-800">Dr. Tina</div>

      {/* Desktop Links */}
      <div className="hidden md:flex space-x-8 items-center">
        <Link href="#about" className="text-gray-700 hover:text-rose-600 transition-colors">About</Link>
        <Link href="#collab" className="text-gray-700 hover:text-rose-600 transition-colors">Collaborate</Link>
        <Link href="#resources" className="text-gray-700 hover:text-rose-600 transition-colors">Resources</Link>
        <Link href="#bookcollab">
          <Button className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-6 py-2 rounded-full text-sm shadow-md hover:shadow-lg transition-all duration-300">
            Let's Connect
          </Button>
        </Link>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-6 h-6 text-rose-600" /> : <Menu className="w-6 h-6 text-rose-600" />}
        </button>
      </div>
    </div>

    {/* Mobile Menu */}
    {isMobileMenuOpen && (
      <div className="md:hidden mt-4 space-y-4 text-center">
        <Link href="#about" className="block text-gray-700 hover:text-rose-600 transition-colors">About</Link>
        <Link href="#collab" className="block text-gray-700 hover:text-rose-600 transition-colors">Collaborate</Link>
        <Link href="#resources" className="block text-gray-700 hover:text-rose-600 transition-colors">Resources</Link>
        <Link href="#bookcollab" className="block">
          <Button className="mt-2 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white w-full px-6 py-2 rounded-full text-sm shadow-md hover:shadow-lg transition-all duration-300">
            Let's Connect
          </Button>
        </Link>
      </div>
    )}
  </div>
</nav>


      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-rose-200 to-purple-200 rounded-3xl transform rotate-3 opacity-20"></div>
              <Image
                src="../ProfilePicture.jpg"
                alt="Dr. Tina Portrait"
                width={500}
                height={600}
                className="relative rounded-3xl shadow-2xl object-cover"
              />
              <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-4 shadow-lg">
                <Sparkles className="w-8 h-8 text-rose-500" />
              </div>
            </div>
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-serif font-bold text-gray-800 leading-tight">
                  Dr. Tina, <span className="text-rose-600">DDS</span>
                </h1>
                <div className="space-y-2">
                  <p className="text-xl text-gray-600 font-light">Pediatric Dental Resident</p>
                  <p className="text-xl text-gray-600 font-light">Content Creator</p>
                  <p className="text-xl text-gray-600 font-light">Speaker</p>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Inspiring the next generation of smile-makers through science, storytelling, and beautiful aesthetics.
                </p>
              </div>
              <div className="flex flex-col  sm:flex-row gap-4">
                <Link href="https://www.instagram.com/smilesofwisdom?utm_source=ig_web_button_share_sheet&igsh=Y28wMnU1MWZieXZq" className="text-gray-700 hover:text-rose-600 transition-colors">
                <Button className="bg-gradient-to-r w-full from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 py-3 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300">
                  Let's Connect
                </Button>
                </Link>
                <Link href="#bookcollab" className="text-gray-700 hover:text-rose-600 transition-colors">

                <Button
                  variant="outline"
                  className="w-full border-rose-300 text-rose-700 hover:bg-rose-50 px-8 py-3 rounded-full text-lg bg-transparent"

                >
                  Book a Collab
                </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gradient-to-r from-purple-50 to-rose-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center space-y-8">
            <h2 className="text-4xl font-serif font-bold text-gray-800">About Dr. Tina</h2>
            <div className="relative">
              <div className="absolute inset-0 bg-white rounded-3xl transform -rotate-1 shadow-lg"></div>
              <div className="relative bg-white rounded-3xl p-12 shadow-xl">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Heart className="w-8 h-8 text-rose-500 fill-current" />
                </div>
                <blockquote className="text-xl text-gray-700 leading-relaxed italic font-light">
                  "From Lebanon to UB Dental, Dr. Tina is on a mission to inspire the next generation of smile-makers.
                  Currently a pediatric dental resident, she blends science, storytelling, and aesthetics to make dental
                  care more approachable."
                </blockquote>
                <div className="mt-8 flex justify-center">
                  <div className="w-16 h-1 bg-gradient-to-r from-rose-400 to-purple-400 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collab & Brand Work Section */}
      <section id="collab" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif font-bold text-gray-800">Brand Collaborations</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Partnering with brands that share the vision of making dental care beautiful and accessible.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto pb-10">
              {Brands.map((brand, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-8  shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="w-full h-16 bg-gradient-to-r from-rose-100 to-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-gray-700 font-medium">{brand.name}</span>
                    
                  </div>
                </div>
              ))}
            </div>
              <Link href="#bookcollab" className="text-gray-700 hover:text-rose-600 transition-colors">
            <Button className="bg-gradient-to-r from-purple-500 to-rose-500 hover:from-purple-600 hover:to-rose-600 text-white px-8 py-3 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300">
              Want to Collaborate?
            </Button>
              </Link>
          </div>
        </div>
      </section>


     <section id="resources" className="py-20 px-6 bg-gradient-to-r from-rose-50 to-purple-50">
  <div className="container mx-auto">
    <div className="text-center space-y-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-serif font-bold text-gray-800">Resources & Insights</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Sharing knowledge and inspiration for dental students, parents, and fellow professionals.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Card 1 - Dental Students */}
        <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 rounded-3xl overflow-hidden">
          <div className="relative h-48 w-full">
            <Image
              src="../dentalStudents.jpg" // ✅ Place your image here
              alt="Dental Students"
              fill
              className="object-cover"
            />
          </div>
          <CardHeader className="p-6">
            <CardTitle className="text-xl font-serif text-gray-800">Tips for Dental Students</CardTitle>
            <CardDescription className="text-gray-600">
              Navigate your dental school journey with confidence and grace.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Card 2 - Oral Care for Kids */}
        <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 rounded-3xl overflow-hidden">
          <div className="relative h-48 w-full">
            <Image
              src="../Oral Hygien.jpg" // ✅ Place your image here
              alt="Oral Care for Kids"
              fill
              className="object-cover"
            />
          </div>
          <CardHeader className="p-6">
            <CardTitle className="text-xl font-serif text-gray-800">Oral Care for Kids</CardTitle>
            <CardDescription className="text-gray-600">
              What parents need to know about their children's dental health.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Card 3 - Residency Journey */}
        <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 rounded-3xl overflow-hidden">
          <div className="relative h-48 w-full">
            <Image
              src="../Journey.jpg" // ✅ Place your image here
              alt="Residency Journey"
              fill
              className="object-cover"
            />
          </div>
          <CardHeader className="p-6">
            <CardTitle className="text-xl font-serif text-gray-800">My Journey to Residency</CardTitle>
            <CardDescription className="text-gray-600">
              From dreams to reality: the path to pediatric dental residency.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  </div>
</section>

      {/* Instagram Feed Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto ">
          <div className="text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif font-bold text-gray-800">Follow the Journey</h2>
              <p className="text-lg text-gray-600">@smilesofwisdom</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pb-10">
              {post.map((post, i) => (
                <div
                  key={i}
                  className="aspect-square bg-gradient-to-br from-rose-100 to-purple-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                >
                  <Image
                    src= {post.image}
                    alt={`Instagram post ${i}`}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
              <Link href="https://www.instagram.com/smilesofwisdom?utm_source=ig_web_button_share_sheet&igsh=Y28wMnU1MWZieXZq" target="_blank" className="">
            <Button className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-3 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300  ">
              <Instagram className="w-5 h-5 mr-2" />
              Follow Tina's Journey
            </Button>

              </Link>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="bookcollab" className="py-20 px-6 bg-gradient-to-r from-purple-50 to-rose-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif font-bold text-gray-800">Let's Build Something Beautiful Together</h2>
              <p className="text-lg text-gray-600">
                Ready to collaborate or just want to say hello? I'd love to hear from you.
              </p>
            </div>

            <Card className="bg-white border-0 shadow-2xl rounded-3xl overflow-hidden">
              <CardContent className="p-12">
                <form className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Name</label>
                      <Input
                        className="border-rose-200 focus:border-rose-400 rounded-xl py-3"
                        placeholder="Your beautiful name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Email</label>
                      <Input
                        type="email"
                        className="border-rose-200 focus:border-rose-400 rounded-xl py-3"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Message</label>
                    <Textarea
                      className="border-rose-200 focus:border-rose-400 rounded-xl min-h-32"
                      placeholder="Tell me about your project or just say hi!"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="newsletter" className="border-rose-300" />
                    <label htmlFor="newsletter" className="text-sm text-gray-600">
                      Subscribe for gentle dental updates 💌
                    </label>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white py-4 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all duration-300">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gradient-to-r from-rose-100 to-purple-100">
        <div className="container mx-auto">
          <div className="text-center space-y-6">
            <div className="flex justify-center space-x-6">
                          

              <Link
                href="https://www.instagram.com/smilesofwisdom?utm_source=ig_web_button_share_sheet&igsh=Y28wMnU1MWZieXZq"
                className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Instagram className="w-6 h-6 text-rose-600" />
              </Link>
              <Link
                href="smilesofwisdomcollab@gmail.com"
                className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Mail className="w-6 h-6 text-rose-600" />
              </Link>
            </div>
            <div className="text-gray-600">
              <p>&copy; 2025 Dr. Tina, DDS. Made with 💕 for beautiful smiles.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
