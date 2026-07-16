"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FeaturesStripe } from "@/components/landing/features-stripe";

export function FeaturesFaq() {
  return (
    <section
      id="how-it-works"
      className="relative bg-[#efecea] overflow-hidden "
    >
      <svg
          width={1440}
          height={870}
          viewBox="0 0 1440 870"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-34 h-full left-0 w-full opacity-75"
      >
        <defs>
          <linearGradient
              id="mainBrand"
              x1={46}
              y1={733}
              x2={1406}
              y2={219}
              gradientUnits="userSpaceOnUse"
          >
            <stop offset={0} stopColor="#F97316" />
            <stop offset={0.36} stopColor="#FB7C1A" />
            <stop offset={0.72} stopColor="#F59E0B" />
            <stop offset={1} stopColor="#FDE4B8" />
          </linearGradient>
          <linearGradient
              id="softPeach"
              x1={69}
              y1={826}
              x2={1013}
              y2={204}
              gradientUnits="userSpaceOnUse"
          >
            <stop offset={0} stopColor="#F7D7BE" stopOpacity={0.78} />
            <stop offset={0.48} stopColor="#F7DCC6" stopOpacity={0.8} />
            <stop offset={1} stopColor="#F9E7D3" stopOpacity={0.54} />
          </linearGradient>
          <linearGradient
              id="rightGlow"
              x1={859}
              y1={241}
              x2={1450}
              y2={250}
              gradientUnits="userSpaceOnUse"
          >
            <stop offset={0} stopColor="#FBE3D5" stopOpacity={0.44} />
            <stop offset={0.64} stopColor="#F9C892" stopOpacity={0.62} />
            <stop offset={1} stopColor="#F6B55F" stopOpacity={0.82} />
          </linearGradient>
          <linearGradient
              id="fadePeach"
              x1={-5}
              y1={835}
              x2={795}
              y2={327}
              gradientUnits="userSpaceOnUse"
          >
            <stop offset={0} stopColor="#F5E6DA" stopOpacity={0.92} />
            <stop offset={0.34} stopColor="#F6EADD" stopOpacity={0.82} />
            <stop offset={0.88} stopColor="#FAEFE4" stopOpacity={0.46} />
          </linearGradient>
        </defs>
        <path
            opacity={0.9}
            d="M-26 689C46 747 120 775 208 705C313 622 371 457 483 382C610 296 753 291 903 316C1046 340 1153 388 1284 381C1361 377 1410 357 1467 315L1467 211C1391 257 1330 275 1237 266C1120 254 1002 214 868 219C719 224 579 264 472 361C369 455 319 621 203 749C119 842 29 876 -26 858V689Z"
            fill="url(#fadePeach)"
        />
        <path
            d="M-37 861C66 858 162 828 257 722C340 631 380 520 476 438C579 349 710 316 864 335C1008 353 1135 395 1268 380C1338 372 1404 344 1472 292L1472 213C1409 260 1343 284 1258 282C1155 279 1032 239 894 224C741 207 588 225 466 309C340 396 296 540 201 654C129 741 47 785 -37 802V861Z"
            fill="url(#softPeach)"
        />
        <path
            d="M-39 861C72 844 161 791 245 685C324 585 366 461 482 380C607 293 751 285 915 296C1061 307 1167 345 1290 332C1363 324 1422 293 1475 252L1475 149C1414 213 1342 252 1244 267C1153 281 1050 257 922 235C764 208 600 218 463 289C333 356 284 480 204 584C123 688 50 730 -39 749V861Z"
            fill="url(#mainBrand)"
        />
        <path
            opacity={0.7}
            d="M842 222C944 213 1047 220 1161 244C1246 262 1326 274 1396 262C1425 256 1452 246 1475 232V152C1418 211 1350 251 1254 265C1166 278 1068 258 944 238C908 232 874 227 842 222Z"
            fill="url(#rightGlow)"
        />
      </svg>
      <div className="mb-20 relative px-4 pt-20 md:pt-30 z-10">
        <div className="max-w-6xl mx-auto ">
          <h3 className="text-[2.5rem] text-primary text-center md:text-[4.5rem] font-display tracking-[-0.01em] md:tracking-[-0.03em] leading-tight md:leading-[1.14] font-medium text-pretty ">
            See why 1,000+ <br />
            businesses made the switch
          </h3>
          <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-18 my-6 md:my-12">
            <div className="bg-white w-full rounded-3xl p-7 flex gap-6">
              <div className="flex flex-col gap-12 justify-between">
                <div>
                  <span>Payments & Point of Sale</span>
                  <h2 className="text-4xl md:text-5xl text-neutral-900 mt-5">
                    Grow with every transaction
                  </h2>
                </div>
                <div className="mt-14 md:mt-0">
                  <Accordion
                    type="single"
                    collapsible
                    defaultValue="1"
                    className="w-full "
                  >
                    <AccordionItem value="1">
                      <AccordionTrigger
                        className="text-xl border-b rounded-none"
                        arrowClassName="size-5 text-neutral-900"
                      >
                        2.6x your average ticket value
                      </AccordionTrigger>
                      <AccordionContent className="text-neutral-800 text-base mt-4 ">
                        Sell more high value services by letting clients pay
                        over time with Buy Now, Pay Later.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="2">
                      <AccordionTrigger
                        className="text-xl border-b rounded-none"
                        arrowClassName="size-5 text-neutral-900"
                      >
                        Save up to $8K per year on payment processing fees
                      </AccordionTrigger>
                      <AccordionContent className="text-neutral-800 text-base mt-4">
                        Save and make more money with a flat 2.6% processing
                        rate and no hidden Tap to Pay, card-on-file, or manual
                        entry fees.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="3">
                      <AccordionTrigger
                        className="text-xl border-b rounded-none"
                        arrowClassName="size-5 text-neutral-900"
                      >
                        Boost rebooking at checkout
                      </AccordionTrigger>
                      <AccordionContent className="text-neutral-800 text-base mt-4">
                        Keep clients coming back with automated rebooking
                        prompts and custom reminders built into checkout.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="4">
                      <AccordionTrigger
                        className="text-xl border-b rounded-none"
                        arrowClassName="size-5 text-neutral-900"
                      >
                        Accept any payment type
                      </AccordionTrigger>
                      <AccordionContent className="text-neutral-800 text-base mt-4">
                        Take payments from any device with Tap to Pay on iPhone
                        & Android, custom card readers, Invoices, and more.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </div>
            </div>
            <div className="bg-white w-full rounded-3xl p-7 flex gap-6">
              <div className="flex flex-col gap-12 justify-between">
                <div>
                  <span>Client Relationships</span>
                  <h2 className="text-4xl md:text-5xl text-neutral-900 mt-5">
                    Turn clients into regulars
                  </h2>
                </div>
                <div className="mt-14 md:mt-0">
                  <Accordion
                    type="single"
                    collapsible
                    defaultValue="5"
                    className="w-full"
                  >
                    <AccordionItem value="5">
                      <AccordionTrigger
                        className="text-xl border-b rounded-none"
                        arrowClassName="size-5 text-neutral-900"
                      >
                        Provide fast, login free client booking
                      </AccordionTrigger>
                      <AccordionContent className="text-neutral-800 text-base mt-4">
                        Book more clients fast with login free client booking on
                        your free Zobliss Booking Website.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="6">
                      <AccordionTrigger
                        className="text-xl border-b rounded-none"
                        arrowClassName="size-5 text-neutral-900"
                      >
                        Keep client details organized and up to date
                      </AccordionTrigger>
                      <AccordionContent className="text-neutral-800 text-base mt-4">
                        Easily track key client details like past service notes,
                        preferences, before & after images, birthdays, and more
                        with Client Profiles.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="7">
                      <AccordionTrigger
                        className="text-xl border-b rounded-none"
                        arrowClassName="size-5 text-neutral-900"
                      >
                        Create email & text campaigns in seconds
                      </AccordionTrigger>
                      <AccordionContent className="text-neutral-800 text-base mt-4">
                        Keep bookings and retention high by promoting your
                        latest services and offers with marketing assistance.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="8">
                      <AccordionTrigger
                        className="text-xl border-b rounded-none"
                        arrowClassName="size-5 text-neutral-900"
                      >
                        Boost your SEO with Google Booking
                      </AccordionTrigger>
                      <AccordionContent className="text-neutral-800 text-base mt-4">
                        Build your reputation and reach more clients by linking
                        your Zobliss account and Client Reviews to your Google
                        Business Profile.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FeaturesStripe />
    </section>
  );
}
