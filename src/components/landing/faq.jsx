import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { PlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_DATA = [
  {
    question: "Does Zobliss take a percentage for online bookings?",
    answer:
        "Nope! You keep all the money you make from online bookings, and there are no fees for new customers acquired.",
  },
  {
    question: "How do I install Zobliss?",
    answer:
        "Zobliss is a web-based software that can be accessed anywhere from your browser. The Zobliss mobile app can be downloaded from the Apple App Store or Google Play Store.",
  },
  {
    question: "What is a bookable calendar?",
    answer:
        "A bookable calendar is a calendar for an individual who is performing services within the business and requires their own scheduling. This does not include admin team members, like the front desk.",
  },
  {
    question: "Can I cancel?",
    answer:
        "You can cancel your subscription at any time, for any reason — no questions asked, and no fee.",
  },
  {
    question: "How long does setup take?",
    answer:
        "The setup time can be as little as 15 minutes depending on the number of team members, clients, services, and inventory to be added.",
  },
  {
    question: "How does the free trial work?",
    answer:
        "The free trial lasts for 30 days, during which you have access to all Zobliss features except email marketing, text marketing, and the branded app.",
  },
];

export default function Faq() {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:py-24 py-8 flex flex-col gap-16">
        <div className="flex flex-col gap-4 items-center animate-in fade-in slide-in-from-top-10 duration-1000 delay-100 ease-in-out fill-mode-both">
          <Badge
            variant="outline"
            className="text-sm h-auto py-1 px-3 border-0 outline outline-border"
          >
            FAQs
          </Badge>
          <h2 className="text-5xl font-medium text-center max-w-lg">
            Got questions? We’ve got answers ready
          </h2>
        </div>
        <div>
          <Accordion className="w-full flex flex-col gap-6">
            {FAQ_DATA.map((faq, index) => (
              <AccordionItem
                key={`item-${index}`}
                value={`item-${index}`}
                className={cn(
                  "p-6 border border-border rounded-2xl flex flex-col gap-3 group/item hover:bg-neutral-100 data-[state=open]:bg-neutral-100 text-neutral-800 transition-colors animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both",
                  index === 0 && "delay-100",
                  index === 1 && "delay-200",
                  index === 2 && "delay-300",
                  index === 3 && "delay-400",
                  index === 4 && "delay-500",
                )}
              >
                <AccordionTrigger
                  arrowClassName={"hidden"}
                  className="p-0 cursor-pointer text-xl font-medium hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden"
                >
                  {faq.question}
                  <PlusIcon className="w-6 h-6 shrink-0 transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-45" />
                </AccordionTrigger>
                <AccordionContent className="p-0 text-base">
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
