"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Zap, Shield } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Award,
      title: "Certified Excellence",
      description: "India's only UL-certified solar company with proven quality standards",
    },
    {
      icon: Users,
      title: "25,000+ Customers",
      description: "Trusted by homeowners and Fortune 500 companies across India",
    },
    {
      icon: Zap,
      title: "90MW+ Installed",
      description: "India's third-largest EPC installer with massive solar capacity",
    },
    {
      icon: Shield,
      title: "25-Year Warranty",
      description: "Long-term performance guarantee with comprehensive coverage",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-linear-to-br from-orange-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About SolarPro</h1>
            <p className="text-xl text-gray-700">
              Leading the solar revolution in India with world-class technology and exceptional service since 2015
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              At SolarPro, we envision an India powered by clean, sustainable solar energy. Founded by passionate engineers with a vision to make solar accessible to every household, we&apos;ve grown to become one of India&apos;s most trusted solar installation companies.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We don&apos;t just install solar panels—we partner with you for the long term. From free rooftop inspections to 25-year warranties and 5-year maintenance contracts, we ensure your solar journey is smooth and rewarding.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full text-center hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="w-16 h-16 bg-linear-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Journey</h2>
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              { year: "2015", event: "Founded with a vision to transform India's energy landscape" },
              { year: "2018", event: "Reached 5,000 residential installations milestone" },
              { year: "2020", event: "Became India's only UL-certified solar company" },
              { year: "2022", event: "Expanded to 25,000+ customers and 90MW installed capacity" },
              { year: "2024", event: "Recognized as India's third-largest EPC installer" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="shrink-0 w-24 text-2xl font-bold text-orange-600">
                  {item.year}
                </div>
                <div className="flex-1 pb-8 border-l-2 border-orange-200 pl-6">
                  <p className="text-lg text-gray-700">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
