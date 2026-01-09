"use client";

import { useState, useEffect } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { content, siteConfig, testimonials } from '@/lib/content';
import { enhancedCaseStudies, clientLogos } from '@/lib/enhanced-content';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Menu, X, Star, ArrowRight, CheckCircle, MessageCircle, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import FloatingCTA from '@/components/FloatingCTA';

export default function HomePage() {
  const { language, toggleLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderShrunk, setIsHeaderShrunk] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    business: '',
    website: '',
    goals: [] as string[],
    budget: '',
    message: ''
  });

  const t = content[language];
  const currentCaseStudies = enhancedCaseStudies[language];
  const currentTestimonials = testimonials[language];

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderShrunk(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  // WhatsApp link generator
  const getWhatsAppLink = (customMessage?: string) => {
    const message = customMessage || siteConfig.whatsappMessage;
    return `https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
  };

  // Form handlers
  const handleGoalChange = (goal: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      goals: checked 
        ? [...prev.goals, goal]
        : prev.goals.filter(g => g !== goal)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi SakuScale! 

Name: ${formData.name}
Business: ${formData.business}
WhatsApp: ${formData.whatsapp}
Website/IG: ${formData.website}
Goals: ${formData.goals.join(', ')}
Budget: ${formData.budget}

Message: ${formData.message}

I'd like to schedule a free consultation.`;

    window.open(getWhatsAppLink(message), '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b transition-all duration-300 ${isHeaderShrunk ? 'py-2' : 'py-4'}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-black">{siteConfig.agencyName}</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <button onClick={() => scrollToSection('services')} className="text-gray-600 hover:text-black transition-colors">
                {t.nav.services}
              </button>
              <button onClick={() => scrollToSection('proof')} className="text-gray-600 hover:text-black transition-colors">
                {t.nav.proof}
              </button>
              <button onClick={() => scrollToSection('case-studies')} className="text-gray-600 hover:text-black transition-colors">
                {t.nav.caseStudies}
              </button>
              <button onClick={() => scrollToSection('packages')} className="text-gray-600 hover:text-black transition-colors">
                {t.nav.packages}
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-gray-600 hover:text-black transition-colors">
                {t.nav.faq}
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-600 hover:text-black transition-colors">
                {t.nav.contact}
              </button>
            </nav>

            {/* Language Toggle & CTA */}
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleLanguage}
                className="px-3 py-1 text-sm border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
              >
                {t.header.language}
              </button>
              <Button 
                onClick={() => scrollToSection('contact')}
                className="hidden lg:inline-flex bg-black text-white hover:bg-gray-800"
              >
                {t.header.cta}
              </Button>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t">
              <nav className="flex flex-col space-y-4 pt-4">
                <button onClick={() => scrollToSection('services')} className="text-left text-gray-600 hover:text-black">
                  {t.nav.services}
                </button>
                <button onClick={() => scrollToSection('proof')} className="text-left text-gray-600 hover:text-black">
                  {t.nav.proof}
                </button>
                <button onClick={() => scrollToSection('case-studies')} className="text-left text-gray-600 hover:text-black">
                  {t.nav.caseStudies}
                </button>
                <button onClick={() => scrollToSection('packages')} className="text-left text-gray-600 hover:text-black">
                  {t.nav.packages}
                </button>
                <button onClick={() => scrollToSection('faq')} className="text-left text-gray-600 hover:text-black">
                  {t.nav.faq}
                </button>
                <button onClick={() => scrollToSection('contact')} className="text-left text-gray-600 hover:text-black">
                  {t.nav.contact}
                </button>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-black text-white hover:bg-gray-800"
                >
                  {t.header.cta}
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-6xl font-bold text-black mb-6 leading-tight">
                {t.hero.headline}
              </h1>
              <p className="text-xl lg:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
                {t.hero.subheadline}
              </p>
              
              {/* Proof Chips */}
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {t.hero.proofChips.map((chip, index) => (
                  <Badge key={index} variant="secondary" className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-full">
                    {chip}
                  </Badge>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                <Button 
                  size="lg"
                  onClick={() => scrollToSection('contact')}
                  className="bg-black text-white hover:bg-gray-800 px-8 py-4 text-lg rounded-full"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="ml-2" size={20} />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => window.open(getWhatsAppLink(), '_blank')}
                  className="border-black text-black hover:bg-black hover:text-white px-8 py-4 text-lg rounded-full"
                >
                  <MessageCircle className="mr-2" size={20} />
                  {t.hero.secondaryCta}
                </Button>
              </div>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {t.hero.metrics.map((metric, index) => (
                <Card key={index} className="text-center p-6 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-0">
                    <div className="text-3xl lg:text-4xl font-bold text-black mb-2">
                      {metric.value}
                    </div>
                    <div className="text-sm lg:text-base text-gray-600">
                      {metric.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              {t.trustedBy.title}
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              {t.trustedBy.subtitle}
            </p>
          </div>

          {/* Logo Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 items-center justify-items-center mb-8">
            {clientLogos.map((client, index) => (
              <div key={index} className="w-32 h-16 bg-white rounded-lg flex items-center justify-center p-4 shadow-sm border border-gray-100">
                <Image 
                  src={client.logo}
                  alt={`${client.name} - ${client.industry}`}
                  width={128}
                  height={64}
                  className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Partner Badges */}
          <div className="flex flex-wrap justify-center gap-6 mb-4">
            <Badge className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full">
              Google Partner
            </Badge>
            <Badge className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full">
              Meta Business Partner
            </Badge>
            <Badge className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full">
              TikTok Partner
            </Badge>
          </div>

          <p className="text-sm text-gray-500 text-center">
            {t.trustedBy.disclaimer}
          </p>
        </div>
      </section>

      {/* Problem/Opportunity Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                {t.problem.title}
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              {t.problem.cards.map((card, index) => (
                <Card key={index} className="p-6 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-xl font-semibold text-black">
                      {card.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Audit Form */}
            <Card className="max-w-2xl mx-auto p-8 border border-gray-200 rounded-2xl shadow-sm">
              <CardHeader className="text-center p-0 mb-6">
                <CardTitle className="text-2xl font-bold text-black">
                  {t.problem.auditForm.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="flex gap-4">
                  <Input 
                    placeholder={t.problem.auditForm.placeholder}
                    className="flex-1 rounded-full border-gray-300"
                  />
                  <Button 
                    onClick={() => scrollToSection('contact')}
                    className="bg-black text-white hover:bg-gray-800 rounded-full px-6"
                  >
                    {t.problem.auditForm.button}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                {t.services.title}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t.services.subtitle}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {t.services.items.map((service, index) => (
                <Card key={index} className="p-6 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-white">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-xl font-semibold text-black mb-2">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                {t.howWeWork.title}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t.howWeWork.subtitle}
              </p>
            </div>

            <div className="grid lg:grid-cols-5 gap-8">
              {t.howWeWork.steps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-black mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                    {step.description}
                  </p>
                  <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                    {step.deliverable}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Proof/Results Section */}
      <section id="proof" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                {t.proof.title}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-4">
                {t.proof.subtitle}
              </p>
              <p className="text-sm text-gray-500">
                {t.proof.disclaimer}
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {t.proof.metrics.map((metric, index) => (
                <Card key={index} className="text-center p-6 border border-gray-200 rounded-2xl shadow-sm bg-white">
                  <CardContent className="p-0">
                    <div className="text-3xl lg:text-4xl font-bold text-black mb-2">
                      {metric.value}
                    </div>
                    <div className="text-sm lg:text-base text-gray-600">
                      {metric.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Success Stories */}
            <div className="grid lg:grid-cols-3 gap-8">
              {t.proof.stories.map((story, index) => (
                <Card key={index} className="p-6 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-white">
                  <CardHeader className="p-0 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg font-semibold text-black">
                        {story.title}
                      </CardTitle>
                      <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                        {story.industry}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm font-medium text-gray-500">Before:</span>
                        <p className="text-sm text-gray-600">{story.before}</p>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-500">After:</span>
                        <p className="text-sm text-black font-medium">{story.after}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                {t.nav.caseStudies}
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {currentCaseStudies.slice(0, 9).map((caseStudy) => (
                <Card 
                  key={caseStudy.id} 
                  className="overflow-hidden border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedCaseStudy(selectedCaseStudy === caseStudy.id ? null : caseStudy.id)}
                >
                  <div className="aspect-video bg-gray-100">
                    <Image 
                      src={caseStudy.image}
                      alt={caseStudy.title}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                        {caseStudy.industry}
                      </Badge>
                      <span className="text-xs text-gray-500">{caseStudy.location}</span>
                    </div>
                    <CardTitle className="text-lg font-semibold text-black mb-3">
                      {caseStudy.title}
                    </CardTitle>
                    
                    {/* Achievement Metrics - Always Visible */}
                    {caseStudy.achievements && (
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        <div className="bg-green-50 p-2 rounded-lg text-center">
                          <div className="text-sm font-bold text-green-700">{caseStudy.achievements.traffic}</div>
                          <div className="text-xs text-green-600">Traffic</div>
                        </div>
                        <div className="bg-blue-50 p-2 rounded-lg text-center">
                          <div className="text-sm font-bold text-blue-700">{caseStudy.achievements.sales}</div>
                          <div className="text-xs text-blue-600">Sales</div>
                        </div>
                        <div className="bg-purple-50 p-2 rounded-lg text-center">
                          <div className="text-sm font-bold text-purple-700">{caseStudy.achievements.leads}</div>
                          <div className="text-xs text-purple-600">Leads</div>
                        </div>
                        <div className="bg-orange-50 p-2 rounded-lg text-center">
                          <div className="text-sm font-bold text-orange-700">{caseStudy.achievements.conversion}</div>
                          <div className="text-xs text-orange-600">Conversion</div>
                        </div>
                      </div>
                    )}
                  </CardHeader>
                  
                  {selectedCaseStudy === caseStudy.id && (
                    <CardContent className="px-6 pb-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-black mb-1">Challenge:</h4>
                          <p className="text-sm text-gray-600">{caseStudy.challenge}</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-black mb-1">Solution:</h4>
                          <p className="text-sm text-gray-600">{caseStudy.solution}</p>
                        </div>
                        
                        {/* Key Achievements */}
                        {caseStudy.achievements && (
                          <div>
                            <h4 className="font-medium text-black mb-2">Key Achievements:</h4>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="bg-green-50 p-3 rounded-lg">
                                <div className="text-lg font-bold text-green-700">{caseStudy.achievements.traffic}</div>
                                <div className="text-xs text-green-600">Traffic Growth</div>
                              </div>
                              <div className="bg-blue-50 p-3 rounded-lg">
                                <div className="text-lg font-bold text-blue-700">{caseStudy.achievements.sales}</div>
                                <div className="text-xs text-blue-600">Sales Growth</div>
                              </div>
                              <div className="bg-purple-50 p-3 rounded-lg">
                                <div className="text-lg font-bold text-purple-700">{caseStudy.achievements.leads}</div>
                                <div className="text-xs text-purple-600">Lead Generation</div>
                              </div>
                              <div className="bg-orange-50 p-3 rounded-lg">
                                <div className="text-lg font-bold text-orange-700">{caseStudy.achievements.conversion}</div>
                                <div className="text-xs text-orange-600">Conversion Rate</div>
                              </div>
                            </div>
                          </div>
                        )}

                        <div>
                          <h4 className="font-medium text-black mb-1">Results:</h4>
                          <ul className="space-y-1">
                            {caseStudy.results.map((result, index) => (
                              <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                                <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                                {result}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <span className="text-xs text-gray-500">Timeline: {caseStudy.timeline}</span>
                        </div>
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                What Our Clients Say
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {currentTestimonials.slice(0, 9).map((testimonial) => (
                <Card key={testimonial.id} className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                        <Image 
                          src={testimonial.photo}
                          alt={`${testimonial.name} - ${testimonial.role}`}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium text-black">{testimonial.name}</div>
                        <div className="text-sm text-gray-500">
                          {testimonial.role}, {testimonial.business}
                        </div>
                        <div className="text-sm text-gray-500">{testimonial.city}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                {t.packages.title}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t.packages.subtitle}
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              {t.packages.plans.map((plan, index) => (
                <Card 
                  key={index} 
                  className={`p-8 border rounded-2xl shadow-sm hover:shadow-md transition-shadow relative ${
                    plan.popular ? 'border-black bg-black text-white' : 'border-gray-200 bg-white'
                  }`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white">
                      Most Popular
                    </Badge>
                  )}
                  
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-black'}`}>
                      {plan.name}
                    </CardTitle>
                    <CardDescription className={`text-lg mb-4 ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                      {plan.subtitle}
                    </CardDescription>
                    <div className={`text-3xl font-bold ${plan.popular ? 'text-white' : 'text-black'}`}>
                      {plan.price}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="p-0">
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3">
                          <CheckCircle size={16} className={`flex-shrink-0 ${plan.popular ? 'text-green-400' : 'text-green-500'}`} />
                          <span className={`text-sm ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="space-y-3 mb-6">
                      <div>
                        <span className={`text-sm font-medium ${plan.popular ? 'text-gray-300' : 'text-gray-500'}`}>
                          Best for:
                        </span>
                        <p className={`text-sm ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                          {plan.bestFor}
                        </p>
                      </div>
                      <div>
                        <span className={`text-sm font-medium ${plan.popular ? 'text-gray-300' : 'text-gray-500'}`}>
                          Timeline:
                        </span>
                        <p className={`text-sm ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                          {plan.timeline}
                        </p>
                      </div>
                    </div>
                    
                    <Button 
                      onClick={() => scrollToSection('contact')}
                      className={`w-full ${
                        plan.popular 
                          ? 'bg-white text-black hover:bg-gray-100' 
                          : 'bg-black text-white hover:bg-gray-800'
                      }`}
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Add-ons */}
            <Card className="p-8 border border-gray-200 rounded-2xl shadow-sm bg-white">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl font-bold text-black">
                  {t.packages.addOns.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2 gap-4">
                  {t.packages.addOns.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                      <span className="text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                {t.faq.title}
              </h2>
              <p className="text-lg text-gray-600">
                {t.faq.subtitle}
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {t.faq.items.map((item, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-white border border-gray-200 rounded-2xl px-6"
                >
                  <AccordionTrigger className="text-left font-medium text-black hover:no-underline py-6">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                {t.contact.title}
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                {t.contact.subtitle}
              </p>
              <p className="text-sm text-gray-500">
                {t.contact.promise}
              </p>
            </div>

            <Card className="p-8 border border-gray-200 rounded-2xl shadow-sm bg-white">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      {t.contact.form.name}
                    </label>
                    <Input 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="rounded-lg border-gray-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      {t.contact.form.whatsapp}
                    </label>
                    <Input 
                      required
                      type="tel"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                      className="rounded-lg border-gray-300"
                    />
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      {t.contact.form.business}
                    </label>
                    <Input 
                      required
                      value={formData.business}
                      onChange={(e) => setFormData(prev => ({ ...prev, business: e.target.value }))}
                      className="rounded-lg border-gray-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      {t.contact.form.website}
                    </label>
                    <Input 
                      value={formData.website}
                      onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
                      className="rounded-lg border-gray-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-3">
                    {t.contact.form.goals}
                  </label>
                  <div className="grid lg:grid-cols-2 gap-3">
                    {t.contact.form.goalOptions.map((goal, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`goal-${index}`}
                          checked={formData.goals.includes(goal)}
                          onCheckedChange={(checked) => handleGoalChange(goal, checked as boolean)}
                        />
                        <label htmlFor={`goal-${index}`} className="text-sm text-gray-600">
                          {goal}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    {t.contact.form.budget}
                  </label>
                  <Select value={formData.budget} onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}>
                    <SelectTrigger className="rounded-lg border-gray-300">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      {t.contact.form.budgetOptions.map((option, index) => (
                        <SelectItem key={index} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    {t.contact.form.message}
                  </label>
                  <Textarea 
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className="rounded-lg border-gray-300"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    type="submit"
                    className="flex-1 bg-black text-white hover:bg-gray-800 py-3 rounded-lg"
                  >
                    {t.contact.form.submit}
                  </Button>
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={() => window.open(getWhatsAppLink(), '_blank')}
                    className="flex-1 border-black text-black hover:bg-black hover:text-white py-3 rounded-lg"
                  >
                    <MessageCircle className="mr-2" size={18} />
                    {t.contact.form.whatsappCta}
                  </Button>
                </div>

                <p className="text-xs text-gray-500 text-center">
                  {t.contact.privacy}
                </p>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-4 gap-8 mb-8">
              {/* Company Info */}
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold mb-4">{siteConfig.agencyName}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {t.footer.description}
                </p>
                <div className="flex space-x-4">
                  <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                    <ExternalLink size={20} />
                  </a>
                  <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                    <ExternalLink size={20} />
                  </a>
                  <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                    <ExternalLink size={20} />
                  </a>
                  <a href={siteConfig.social.tiktok} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Services */}
              <div>
                <h4 className="font-semibold mb-4">{t.footer.services.title}</h4>
                <ul className="space-y-2">
                  {t.footer.services.items.map((item, index) => (
                    <li key={index}>
                      <a href="#services" className="text-gray-300 hover:text-white text-sm">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-semibold mb-4">{t.footer.contact.title}</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-gray-400" />
                    <span className="text-gray-300 text-sm">{t.footer.contact.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={16} className="text-gray-400" />
                    <a href={`mailto:${t.footer.contact.email}`} className="text-gray-300 hover:text-white text-sm">
                      {t.footer.contact.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={16} className="text-gray-400" />
                    <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white text-sm">
                      {t.footer.contact.whatsapp}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8 text-center">
              <p className="text-gray-400 text-sm">
                {t.footer.copyright}
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating CTA */}
      <FloatingCTA key={language} />
    </div>
  );
}