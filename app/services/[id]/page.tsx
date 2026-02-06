"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ArrowLeft, Clock, Users, Zap, Home, Shield } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";

const serviceDetails = {
  residential: {
    title: "Residential Solar",
    shortDesc: "Complete solar solutions for homes",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
    fullDescription: "Transform your home with clean, renewable energy. Our residential solar solutions are designed to meet your household's unique energy needs with premium quality components and expert installation.",
    benefits: [
      {
        icon: Zap,
        title: "Lower Electricity Bills",
        description: "Reduce your monthly electricity bills by up to 90% with a customized solar system."
      },
      {
        icon: Home,
        title: "Home Value Increase",
        description: "Solar installations increase your home's market value by 3-4% on average."
      },
      {
        icon: Shield,
        title: "Energy Independence",
        description: "Generate your own power and protect yourself from rising electricity costs."
      }
    ],
    whatIncluded: [
      "Free Rooftop Inspection and assessment",
      "3D Design Preview with satellite imagery",
      "Premium quality solar panels (25-30 year warranty)",
      "Advanced monitoring system",
      "Cyclone-proof installation with structural warranty",
      "0% EMI financing options available",
      "5-year annual maintenance contract"
    ],
    process: [
      {
        step: 1,
        title: "Initial Consultation",
        description: "Meet with our solar experts to discuss your energy needs and goals."
      },
      {
        step: 2,
        title: "Site Assessment",
        description: "Our team visits your home for a thorough rooftop inspection and analysis."
      },
      {
        step: 3,
        title: "Design & Quote",
        description: "Receive a customized 3D design and detailed quote for your system."
      },
      {
        step: 4,
        title: "Installation",
        description: "Our certified technicians install your system safely and efficiently (1-2 days)."
      },
      {
        step: 5,
        title: "Monitoring Setup",
        description: "Configure your monitoring system and show you how to track performance."
      }
    ],
    faq: [
      {
        question: "How much can I save with solar?",
        answer: "Most homeowners save ₹50,000-₹2,00,000+ over the system's lifetime, depending on system size and energy consumption."
      },
      {
        question: "What if my roof isn't ideal?",
        answer: "Our designers will find creative solutions. We can install on walls, grounds, or tracking systems if needed."
      },
      {
        question: "Does solar work in monsoon/winter?",
        answer: "Yes! Solar panels work in all weather conditions. Even on cloudy days, they generate electricity, though output is reduced."
      }
    ]
  },
  commercial: {
    title: "Commercial Solar",
    shortDesc: "Reduce operational costs with solar",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80",
    fullDescription: "Optimize your business's bottom line with scalable commercial solar solutions. Reduce energy costs, increase efficiency, and demonstrate corporate sustainability.",
    benefits: [
      {
        icon: Zap,
        title: "Significant Cost Savings",
        description: "Reduce operational expenses by 40-70% with customized commercial systems."
      },
      {
        icon: Users,
        title: "Tax Benefits",
        description: "Access government subsidies, tax credits, and accelerated depreciation benefits."
      },
      {
        icon: Shield,
        title: "Brand Enhancement",
        description: "Show commitment to sustainability and attract environmentally conscious customers."
      }
    ],
    whatIncluded: [
      "Comprehensive energy audit and feasibility study",
      "Custom system design for your facility",
      "ROI analysis and financial projections",
      "Professional installation and certification",
      "Advanced monitoring and reporting system",
      "Ongoing maintenance and support",
      "24/7 technical assistance"
    ],
    process: [
      {
        step: 1,
        title: "Energy Audit",
        description: "Detailed analysis of your current energy consumption and costs."
      },
      {
        step: 2,
        title: "Custom Design",
        description: "Engineering team designs optimal system for your facility."
      },
      {
        step: 3,
        title: "Financial Analysis",
        description: "Detailed ROI projections and government incentive information."
      },
      {
        step: 4,
        title: "Professional Installation",
        description: "Minimal disruption to your business operations during installation."
      },
      {
        step: 5,
        title: "Performance Optimization",
        description: "Continuous monitoring to ensure maximum system efficiency."
      }
    ],
    faq: [
      {
        question: "Will solar installation disrupt my business?",
        answer: "We plan installations during off-hours and weekends to minimize disruption. Most installations take 3-10 days depending on system size."
      },
      {
        question: "What about roof repairs or leaks?",
        answer: "We thoroughly inspect your roof first. If needed, repairs are completed before installation with full warranty protection."
      },
      {
        question: "Can I go completely off-grid?",
        answer: "Yes, we can design systems with battery storage for complete energy independence or grid-connected systems for maximum savings."
      }
    ]
  },
  housing: {
    title: "Housing Society Solar",
    shortDesc: "Shared solar for communities",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    fullDescription: "Bring clean energy to your entire community with shared solar solutions designed for apartment complexes and gated communities.",
    benefits: [
      {
        icon: Users,
        title: "Community Savings",
        description: "Share costs and savings across all residents and apartment owners."
      },
      {
        icon: Zap,
        title: "Common Area Power",
        description: "Power common areas, water pumps, and security systems with solar energy."
      },
      {
        icon: Shield,
        title: "Easy Management",
        description: "Simplified billing and transparent cost sharing among members."
      }
    ],
    whatIncluded: [
      "Community-wide solar system assessment",
      "Shared installation on terrace/common areas",
      "Fair billing system for all members",
      "Central monitoring and performance tracking",
      "Community education and training",
      "Professional maintenance contracts",
      "Government registration and documentation"
    ],
    process: [
      {
        step: 1,
        title: "Community Meeting",
        description: "Present benefits and explain how shared solar works to all members."
      },
      {
        step: 2,
        title: "Feasibility Study",
        description: "Assess building structure and determine optimal system design."
      },
      {
        step: 3,
        title: "Approval Process",
        description: "Get society approval and handle all government documentation."
      },
      {
        step: 4,
        title: "System Installation",
        description: "Professional installation with minimal disruption to residents."
      },
      {
        step: 5,
        title: "Ongoing Support",
        description: "Training for members and continuous technical support."
      }
    ],
    faq: [
      {
        question: "How are costs divided among members?",
        answer: "Costs can be divided equally or based on each member's usage. Our smart metering system tracks individual consumption."
      },
      {
        question: "What if a member wants to move out?",
        answer: "Costs are adjusted accordingly. The new member assumes their proportional responsibility."
      },
      {
        question: "Who handles maintenance?",
        answer: "We provide annual maintenance contracts that cover all repairs and cleaning needed."
      }
    ]
  },
  maintenance: {
    title: "Maintenance & Support",
    shortDesc: "5-year maintenance contracts",
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80",
    fullDescription: "Keep your solar system running at peak performance with our comprehensive maintenance and support services.",
    benefits: [
      {
        icon: Clock,
        title: "24/7 Support",
        description: "Available round-the-clock for any questions or emergency support needs."
      },
      {
        icon: Zap,
        title: "Performance Optimization",
        description: "Regular maintenance ensures your system operates at maximum efficiency."
      },
      {
        icon: Shield,
        title: "Peace of Mind",
        description: "Comprehensive warranty coverage on all maintenance work performed."
      }
    ],
    whatIncluded: [
      "Quarterly professional cleaning of panels",
      "Monthly remote performance monitoring",
      "Annual professional inspection",
      "Inverter functionality checks",
      "Electrical safety testing",
      "24/7 emergency support hotline",
      "Parts warranty and labor warranty",
      "Performance reports every quarter"
    ],
    process: [
      {
        step: 1,
        title: "Maintenance Schedule",
        description: "We create a customized maintenance plan based on your system."
      },
      {
        step: 2,
        title: "Quarterly Cleaning",
        description: "Professional team cleans all panels using safe, efficient methods."
      },
      {
        step: 3,
        title: "Monthly Monitoring",
        description: "Remote monitoring system tracks performance 24/7."
      },
      {
        step: 4,
        title: "Annual Inspection",
        description: "Comprehensive in-person inspection and testing of all components."
      },
      {
        step: 5,
        title: "Quick Response",
        description: "24-hour emergency response for any issues or concerns."
      }
    ],
    faq: [
      {
        question: "How often should panels be cleaned?",
        answer: "We recommend cleaning every 3-4 months. More frequent cleaning in dusty areas may be beneficial."
      },
      {
        question: "What if my system stops working?",
        answer: "Call our 24/7 hotline. Our technicians will diagnose and fix the issue quickly."
      },
      {
        question: "Does maintenance void my warranty?",
        answer: "No, regular maintenance actually helps maintain warranty coverage and system performance."
      }
    ]
  }
};

export default function ServiceDetail() {
  const params = useParams();
  const serviceId = params.id as string;
  const service = serviceDetails[serviceId as keyof typeof serviceDetails];

  if (!service) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Service Not Found</h1>
          <Link href="/services">
            <Button>Back to Services</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-20">
      {/* Back Button */}
      <div className="py-6 border-b">
        <div className="container mx-auto px-4">
          <Link href="/services" className="flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold">
            <ArrowLeft className="w-5 h-5" />
            Back to Services
          </Link>
        </div>
      </div>

      {/* Service Header */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-xl"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl font-bold mb-4">{service.title}</h1>
              <p className="text-gray-600 text-lg mb-6">{service.fullDescription}</p>

              <Link href="/contact">
                <Button size="lg" className="w-full bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 mb-4">
                  Schedule Consultation
                </Button>
              </Link>
              <Link href="/products">
                <Button size="lg" variant="outline" className="w-full">
                  View Our Products
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Choose This Service?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {service.benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="pt-8">
                      <IconComponent className="w-12 h-12 text-orange-600 mb-4" />
                      <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">What's Included</h2>
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-8">
                <ul className="space-y-4">
                  {service.whatIncluded.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Process</h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {service.process.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {item.step}
                    </div>
                    {index < service.process.length - 1 && (
                      <div className="w-1 h-16 bg-orange-200 mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="max-w-2xl mx-auto space-y-6">
            {service.faq.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{item.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{item.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-linear-to-r from-orange-50 to-yellow-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Contact our team today to learn more about this service and get a free consultation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                Schedule Consultation
              </Button>
            </Link>
            <Link href="/products">
              <Button size="lg" variant="outline">
                Explore Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
