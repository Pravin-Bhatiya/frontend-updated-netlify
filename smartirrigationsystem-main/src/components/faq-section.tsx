import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { HelpCircle, Lightbulb } from "lucide-react"

const faqData = [
  {
    question: "How do I know when to irrigate my crop?",
    answer: "The system monitors soil moisture levels in real-time. When moisture drops below the optimal threshold (usually 30-40% depending on your crop), you'll receive an alert. The dashboard also shows weather forecasts - if rain is expected within 24 hours, you can delay irrigation to save water."
  },
  {
    question: "What if my pump doesn't turn on?",
    answer: "First, check if the water tank level is sufficient (above 20%). Ensure the pump is connected to power and the manual override switch is in AUTO mode. If the issue persists, check for error messages in the alerts panel or contact our support team at officialsmartirrigationsystem@gmail.com."
  },
  {
    question: "Can I use this system without internet?",
    answer: "The basic irrigation functions work offline using local sensors. However, weather forecasts, remote monitoring, and mobile alerts require internet connectivity. The system stores data locally and syncs when connection is restored."
  },
  {
    question: "How accurate are the weather forecasts?",
    answer: "We use data from the Indian Meteorological Department (IMD) which provides forecasts with 80-90% accuracy for the next 3 days. For irrigation decisions, we recommend combining weather data with real-time soil moisture readings for best results."
  },
  {
    question: "Can I view old data of my farm?",
    answer: "Yes! The dashboard includes historical charts showing temperature, humidity, soil moisture, and water usage patterns for the past weeks and months. This helps you understand seasonal patterns and optimize your irrigation schedule."
  },
  {
    question: "What crops work best with this system?",
    answer: "This system is ideal for vegetables, fruits, and cash crops grown in hilly regions. It's particularly effective for tomatoes, potatoes, cabbage, ginger, cardamom, and fruit orchards. The system adapts to different crop water requirements through customizable moisture thresholds."
  }
]

export function FAQSection() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <HelpCircle className="h-8 w-8 text-primary" />
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Common questions from farmers using AgroSmart irrigation system
          </p>
        </div>

        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-secondary" />
              Farmer Support & Guidance
            </GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqData.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </GlassCardContent>
        </GlassCard>

        <div className="mt-8 text-center">
          <div className="p-6 bg-primary/10 rounded-lg">
            <p className="text-sm font-medium text-primary mb-2">
              Still have questions?
            </p>
            <p className="text-sm text-muted-foreground">
              Contact our support team at{" "}
              <a 
                href="mailto:officialsmartirrigationsystem@gmail.com"
                className="text-primary hover:underline font-medium"
              >
                officialsmartirrigationsystem@gmail.com
              </a>
              {" "}or call the Kisan Call Center at{" "}
              <a 
                href="tel:1800-180-1551"
                className="text-primary hover:underline font-medium"
              >
                1800-180-1551
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}