"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ArrowLeft, Zap, Leaf, Shield } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";

const productDetails = {
  monocrystalline: {
    name: "Monocrystalline Solar Panels",
    power: "540W - 580W",
    efficiency: "21.5% - 22.8%",
    warranty: "25 years performance, 12 years product",
    price: "₹30 - ₹35 per watt",
    image: "https://images.unsplash.com/photo-1633356122544-f134ef2e541c?w=600&q=80",
    description: "Our premium monocrystalline solar panels represent the cutting edge of solar technology. Manufactured using the highest quality silicon, these panels deliver superior performance and reliability for residential and commercial installations.",
    features: [
      "Highest efficiency in the market",
      "Better performance in low light",
      "Space-efficient design",
      "Superior heat tolerance",
      "Sleek black appearance",
      "Resistant to degradation",
      "Weather-resistant frame",
      "Anti-reflective glass coating",
    ],
    specifications: {
      dimensions: "1956mm × 992mm × 35mm",
      weight: "22.5 kg",
      tempCoefficient: "-0.35% per °C",
      noct: "45°C",
      fireRating: "Type 1",
      windLoad: "2400 Pa",
    },
    benefits: [
      {
        icon: Zap,
        title: "Maximum Energy Production",
        description: "Convert more sunlight into usable electricity with industry-leading efficiency rates."
      },
      {
        icon: Leaf,
        title: "Environmental Impact",
        description: "Reduce your carbon footprint significantly with zero-emission clean energy generation."
      },
      {
        icon: Shield,
        title: "Long-term Reliability",
        description: "25-year performance guarantee ensures decades of consistent power generation."
      }
    ],
    installation: "Installation typically takes 1-2 days depending on system size. Our certified technicians ensure proper mounting, electrical connections, and system testing.",
    maintenance: "Minimal maintenance required - occasional cleaning and annual inspection recommended to maintain optimal performance."
  },
  polycrystalline: {
    name: "Polycrystalline Solar Panels",
    power: "330W - 340W",
    efficiency: "16.5% - 17.5%",
    warranty: "25 years performance, 10 years product",
    price: "₹25 - ₹28 per watt",
    image: "https://images.unsplash.com/photo-1509391366360-2e938d440dbb?w=600&q=80",
    description: "Cost-effective polycrystalline solar panels that provide reliable, proven performance for budget-conscious installations. Ideal for large-scale projects and commercial applications.",
    features: [
      "Cost-effective solution",
      "Reliable performance",
      "Good for large installations",
      "Proven technology",
      "Blue appearance",
      "Well-established supply chain",
      "Easy to install",
      "Recyclable materials",
    ],
    specifications: {
      dimensions: "1956mm × 992mm × 35mm",
      weight: "21.5 kg",
      tempCoefficient: "-0.45% per °C",
      noct: "48°C",
      fireRating: "Type 1",
      windLoad: "2000 Pa",
    },
    benefits: [
      {
        icon: Zap,
        title: "Affordable Solar",
        description: "Get solar power without breaking the bank - lowest cost per watt option."
      },
      {
        icon: Leaf,
        title: "Proven Technology",
        description: "Decades of field-tested performance and reliability in all climates."
      },
      {
        icon: Shield,
        title: "Excellent Value",
        description: "Best return on investment for budget-conscious customers."
      }
    ],
    installation: "Quick and straightforward installation - ideal for large-scale projects. Typically 1-2 days for most installations.",
    maintenance: "Standard maintenance - annual inspection and occasional cleaning recommended."
  },
  bifacial: {
    name: "Bifacial Solar Panels",
    power: "450W - 550W",
    efficiency: "22% - 23%",
    warranty: "30 years performance, 15 years product",
    price: "₹35 - ₹40 per watt",
    image: "https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82?w=600&q=80",
    description: "Revolutionary bifacial solar panels that generate power from both front and back surfaces. Generate up to 30% more energy compared to standard panels with elevated installations.",
    features: [
      "Generate power from both sides",
      "Up to 30% more energy output",
      "Ideal for elevated structures",
      "Premium performance",
      "Transparent backsheet",
      "Higher degradation resistance",
      "Enhanced temperature coefficient",
      "Perfect for solar farms",
    ],
    specifications: {
      dimensions: "1956mm × 992mm × 35mm",
      weight: "24.0 kg",
      tempCoefficient: "-0.30% per °C",
      noct: "42°C",
      fireRating: "Type 1",
      windLoad: "2600 Pa",
    },
    benefits: [
      {
        icon: Zap,
        title: "Superior Energy Output",
        description: "Capture sunlight from both sides - up to 30% more energy generation."
      },
      {
        icon: Leaf,
        title: "Maximum Sustainability",
        description: "Achieve environmental goals faster with premium energy output."
      },
      {
        icon: Shield,
        title: "Extended Warranty",
        description: "30-year performance guarantee for long-term peace of mind."
      }
    ],
    installation: "Requires elevated installation on mounting systems or special trackers. 2-3 days installation with certified technicians.",
    maintenance: "Requires occasional cleaning from below for optimal performance. Annual professional inspection recommended."
  },
};

export default function ProductDetail() {
  const params = useParams();
  const productId = params.id as string;
  const product = productDetails[productId as keyof typeof productDetails];

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Link href="/products">
            <Button>Back to Products</Button>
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
          <Link href="/products" className="flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold">
            <ArrowLeft className="w-5 h-5" />
            Back to Products
          </Link>
        </div>
      </div>

      {/* Product Header */}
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
                src={product.image}
                alt={product.name}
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
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
              <p className="text-gray-600 text-lg mb-6">{product.description}</p>

              <div className="bg-orange-50 rounded-xl p-6 mb-6 border-2 border-orange-200">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-gray-600 text-sm">Power Output</p>
                    <p className="text-2xl font-bold text-orange-600">{product.power}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Efficiency</p>
                    <p className="text-2xl font-bold text-orange-600">{product.efficiency}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Warranty</p>
                    <p className="text-lg font-bold text-orange-600">{product.warranty}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Price Range</p>
                    <p className="text-lg font-bold text-orange-600">{product.price}</p>
                  </div>
                </div>
              </div>

              <Link href="/contact">
                <Button size="lg" className="w-full bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 mb-4">
                  Get Quote
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="w-full">
                  View Installation Services
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Choose This Product?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {product.benefits.map((benefit, index) => {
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

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <ul className="space-y-4">
                {product.features.slice(0, 4).map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <ul className="space-y-4">
                {product.features.slice(4).map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12">Technical Specifications</h2>
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-8">
                <div className="space-y-4">
                  {Object.entries(product.specifications).map(([key, value], idx) => (
                    <div key={idx} className="flex justify-between items-center pb-4 border-b last:border-b-0">
                      <span className="font-semibold text-gray-700 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-gray-600">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Installation & Maintenance */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Installation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{product.installation}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Maintenance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{product.maintenance}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-linear-to-r from-orange-50 to-yellow-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Go Solar?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Contact our solar experts today to get a personalized quote and installation plan
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                Get Free Quote
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline">
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
