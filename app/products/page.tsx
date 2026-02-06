"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

const products = [
  {
    name: "Monocrystalline Solar Panels",
      id: "monocrystalline",
    power: "540W - 580W",
    efficiency: "21.5% - 22.8%",
    warranty: "25 years performance, 12 years product",
    price: "₹30 - ₹35 per watt",
    features: [
      "Highest efficiency in the market",
      "Better performance in low light",
      "Space-efficient design",
      "Superior heat tolerance",
      "Sleek black appearance",
    ],
    recommended: true,
  },
  {
    name: "Polycrystalline Solar Panels",
      id: "polycrystalline",
    power: "330W - 340W",
    efficiency: "16.5% - 17.5%",
    warranty: "25 years performance, 10 years product",
    price: "₹25 - ₹28 per watt",
    features: [
      "Cost-effective solution",
      "Reliable performance",
      "Good for large installations",
      "Proven technology",
      "Blue appearance",
    ],
    recommended: false,
  },
  {
    name: "Bifacial Solar Panels",
      id: "bifacial",
    power: "450W - 550W",
    efficiency: "22% - 23%",
    warranty: "30 years performance, 15 years product",
    price: "₹35 - ₹40 per watt",
    features: [
      "Generate power from both sides",
      "Up to 30% more energy",
      "Ideal for elevated structures",
      "Premium performance",
      "Transparent backsheet",
    ],
    recommended: false,
  },
];

const inverters = [
  {
    name: "String Inverter",
      id: "string-inverter",
    capacity: "3kW - 100kW",
    efficiency: "98%+",
    warranty: "10 years",
    features: ["Cost-effective", "Simple installation", "Centralized monitoring", "Proven reliability"],
  },
  {
    name: "Microinverter",
      id: "microinverter",
    capacity: "250W - 500W per panel",
    efficiency: "96%+",
    warranty: "25 years",
    features: ["Panel-level optimization", "Enhanced safety", "Better performance in shade", "Easy expansion"],
  },
];

export default function Products() {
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Products</h1>
            <p className="text-xl text-gray-700">
              Premium solar panels and inverters from world-leading manufacturers
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solar Panels */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Solar Panels</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
                <Link key={index} href={`/products/${product.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                  <Card className={`h-full cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${product.recommended ? "border-2 border-orange-500" : ""}`}>
                  {product.recommended && (
                    <div className="bg-linear-to-r from-orange-500 to-yellow-500 text-white text-center py-2 font-semibold">
                      Recommended
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{product.name}</CardTitle>
                    <CardDescription>
                      <div className="space-y-1 mt-4">
                        <p><strong>Power:</strong> {product.power}</p>
                        <p><strong>Efficiency:</strong> {product.efficiency}</p>
                        <p><strong>Warranty:</strong> {product.warranty}</p>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-orange-600 mb-6">{product.price}</div>
                    <ul className="space-y-3 mb-6">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                      <Button className="w-full bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                        View Details →
                      </Button>
                  </CardContent>
                </Card>
              </motion.div>
                </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Inverters */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Solar Inverters</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {inverters.map((inverter, index) => (
              <Link key={index} href={`/products/${inverter.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <CardHeader>
                      <CardTitle className="text-2xl">{inverter.name}</CardTitle>
                      <CardDescription>
                        <div className="space-y-1 mt-4">
                          <p><strong>Capacity:</strong> {inverter.capacity}</p>
                          <p><strong>Efficiency:</strong> {inverter.efficiency}</p>
                          <p><strong>Warranty:</strong> {inverter.warranty}</p>
                        </div>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3 mb-6">
                        {inverter.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className="w-full bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                        View Details →
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Need Help Choosing?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Our solar experts will help you select the perfect system for your needs
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
              Schedule Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
