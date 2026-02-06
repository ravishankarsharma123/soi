import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How much can I save with solar panels?",
    answer: "Most homeowners save 70-90% on their electricity bills. The exact savings depend on your current consumption, system size, and sunlight exposure. Our free consultation includes a detailed savings analysis.",
  },
  {
    question: "What is the cost of installation?",
    answer: "Installation costs vary based on system size and your rooftop specifications. We offer 0% EMI for 6 months and flexible 5-year payment plans. A typical 3kW residential system starts from ₹1.8 lakhs.",
  },
  {
    question: "How long does installation take?",
    answer: "Most residential installations are completed within 2-3 days. This includes mounting structure installation, panel setup, and electrical connections. We handle all permissions and paperwork.",
  },
  {
    question: "What warranty do you provide?",
    answer: "We provide a 25-year performance warranty on solar panels, 10-year warranty on inverters, and 5-year warranty on installation. Plus, a free 5-year annual maintenance contract.",
  },
  {
    question: "Will solar panels work during cloudy days?",
    answer: "Yes! Solar panels generate electricity even on cloudy days, though at reduced capacity. Our systems are designed to maximize energy capture in all weather conditions.",
  },
  {
    question: "Do I need to clean the solar panels?",
    answer: "Regular cleaning ensures optimal performance. With our 5-year maintenance contract, we handle quarterly cleaning and performance monitoring for you.",
  },
];

export default function FAQ() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about solar installation
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold hover:text-orange-600">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
