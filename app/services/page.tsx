"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Building2, Users, Wrench, CheckCircle } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Home,
    title: "Residential Solar",
    description: "Transform your home with clean solar energy and significantly reduce your electricity bills.",
    features: [
      "Free rooftop inspection and 3D design preview",
      "Customized system design based on your consumption",
      "Cyclone-proof installation with chemically anchored structures",
      "25-year performance warranty on solar panels",
      "0% EMI for 6 months or flexible 5-year payment plans",
      "5-year free annual maintenance contract",
    ],
    // image: "🏠",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  },
  {
    icon: Building2,
    title: "Commercial Solar",
    description: "Reduce operational costs and demonstrate your commitment to sustainability.",
    features: [
      "Detailed ROI analysis and financial modeling",
      "Scalable systems from 10kW to multiple MW",
      "Tax benefits and accelerated depreciation",
      "Minimal downtime during installation",
      "Real-time monitoring and analytics dashboard",
      "Dedicated account manager",
    ],
    // image: "🏢",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  },
  {
    icon: Users,
    title: "Housing Society Solutions",
    description: "Shared solar solutions that benefit entire communities with reduced costs.",
    features: [
      "Common area lighting and lift power solutions",
      "Individual metering for apartment units",
      "Transparent billing and energy distribution",
      "Community management portal",
      "Reduced electricity bills for all residents",
      "Increase property value",
    ],
    // image: "🏘️",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description: "Keep your solar system running at peak performance with professional maintenance.",
    features: [
      "Quarterly cleaning and inspection",
      "Performance monitoring and optimization",
      "Preventive and corrective maintenance",
      "Priority support and quick response times",
      "Detailed performance reports",
      "Remote monitoring 24/7",
    ],
    // image: "🔧",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  },
];

export default function Services() {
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-700">
              Comprehensive solar solutions for every need—from homes to large commercial installations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="overflow-hidden">
                    <div className={`grid md:grid-cols-2 gap-8   ${isEven ? "" : "md:grid-flow-dense"}`}>
                      <div className={`${isEven ? "" : "md:col-start-2"}`}>
                        <CardHeader>
                          <div className="w-16 h-16 bg-linear-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center mb-4">
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          <CardTitle className="text-3xl">{service.title}</CardTitle>
                          <CardDescription className="text-lg">
                            {service.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-3 mb-6">
                            {service.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                                <span className="text-gray-700">{feature}</span>
                              </li>
                            ))}
                          </ul>
                          <Link href="/contact">
                            <Button className="bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                              Get Started
                            </Button>
                          </Link>
                        </CardContent>
                      </div>
                        <div className={`flex items-center aspect-video justify-center bg-linear-to-br overflow-hidden from-orange-50 h-full to-yellow- to-yellow-50 rounded-lg ${isEven ? "" : "md:col-start-1 md:row-start-1"}`}>
                        <img src={service.image} alt={service.title} className=" object-cover object-center w-full h-full " />
                        </div>
                        
                        
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-orange-500 to-yellow-500">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Go Solar?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get a free consultation and find out how much you can save with solar energy
          </p>
          <Link href="/calculator">
            <Button size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-100">
              Calculate Your Savings
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
