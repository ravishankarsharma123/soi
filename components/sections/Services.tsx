"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Building2, Users, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    icon: Home,
    title: "Residential Solar",
    id: "residential",
    description: "Complete solar solutions for homes with 0% EMI financing and 25-year warranty.",
    features: ["Free Rooftop Inspection", "3D Design Preview", "Cyclone-Proof Installation"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=80",
  },
  {
    icon: Building2,
    title: "Commercial Solar",
    id: "commercial",
    description: "Reduce operational costs with scalable solar systems for your business.",
    features: ["Custom Design", "ROI Analysis", "Tax Benefits"],
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=400&q=80",
  },
  {
    icon: Users,
    title: "Housing Society",
    id: "housing",
    description: "Shared solar solutions for apartment complexes and gated communities.",
    features: ["Shared Benefits", "Easy Management", "Community Savings"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    id: "maintenance",
    description: "5-year annual maintenance contract with quarterly cleaning and monitoring.",
    features: ["Quarterly Cleaning", "Performance Monitoring", "24/7 Support"],
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&q=80",
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solar solutions tailored to your needs
          </p>
        import Link from "next/link";
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
                <Link key={index} href={`/services/${service.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 border-2 hover:border-orange-500 overflow-hidden group cursor-pointer">
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="text-lg font-bold">{service.title}</h3>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
                </Link>
            );
          })}
        </div>

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 bg-linear-to-r from-orange-50 to-yellow-50 rounded-2xl p-8 md:p-12 border-2 border-orange-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">7+</h3>
              <p className="text-lg text-gray-700">Years in the Market</p>
            </div>
            <div className="text-center border-l-2 border-r-2 border-orange-300 px-6">
              <h3 className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">∞</h3>
              <p className="text-lg text-gray-700">Continuous Growing</p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-orange-600 mb-2">⭐</h3>
              <p className="text-lg text-gray-700">Trusted Customers</p>
            </div>
          </div>
          <p className="text-center text-lg text-gray-700 mt-8 leading-relaxed max-w-3xl mx-auto">
            We have been serving the solar energy industry for <span className="font-bold text-orange-600">7 years with continuous growth</span>. Our commitment to excellence and customer satisfaction has earned us the trust of thousands of satisfied customers across the region. Join our growing family of solar solution users today.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
