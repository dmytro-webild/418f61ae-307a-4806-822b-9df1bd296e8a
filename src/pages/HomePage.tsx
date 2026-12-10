import HeroDotField from "@/components/sections/hero/HeroDotField";
import ServicesDotCells from "@/components/sections/features/ServicesDotCells";
import PricingTiltColumns from "@/components/sections/pricing/PricingTiltColumns";
import GalleryHalftoneRail from "@/components/sections/gallery/GalleryHalftoneRail";
import TestimonialHalftoneLead from "@/components/sections/testimonial/TestimonialHalftoneLead";
import FaqCellRows from "@/components/sections/faq/FaqCellRows";
import ContactSplitCell from "@/components/sections/contact/ContactSplitCell";
import QuoteCalculator from "@/components/sections/quote/QuoteCalculator";
import LoaderFrameDraw from "@/components/loaders/LoaderFrameDraw";

export default function HomePage() {
  return (
    <>
      <LoaderFrameDraw
        introDelay={1}
      />

      <div id="hero" data-webild-section="HeroDotField" data-webild-section-id="HeroDotField-1" data-section="hero" data-scene>
        <HeroDotField
          tag={{
            text: "By appointment only",
            href: "#calculator"
          }}
          title="Precision shade. Pure comfort."
          description="Premium automotive window tinting in Huntington Beach. Heat rejection and UV protection."
          primaryButton={{
            text: "Get My Quote",
            href: "#calculator"
          }}
          secondaryButton={{
            text: "Book Appointment",
            href: "#calculator"
          }}
          introDelay={1}
        />
      </div>

      <div id="services" data-webild-section="ServicesDotCells" data-webild-section-id="ServicesDotCells-1" data-section="services">
        <ServicesDotCells
          title="Engineered for clarity and comfort"
          items={[
            {
              title: "Carbon Window Tint",
              description: "Deep non-reflective dark finish with 99% UV protection and lasting daily privacy.",
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            },
            {
              title: "3M Ceramic IR Tint",
              description: "Maximum infrared heat rejection with zero signal interference for peak cabin comfort.",
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            },
            {
              title: "Precision Film Cut",
              description: "Custom computer-cut patterns fitted precisely to your vehicle's exact window specifications.",
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            },
            {
              title: "Sunroof Tinting",
              description: "High heat rejection ceramic film applied overhead to block direct heat and glare.",
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTiltColumns" data-webild-section-id="PricingTiltColumns-1" data-section="pricing">
        <PricingTiltColumns
          label="Film Packages"
          title="Select Your Window Film Package"
          description="High-performance Carbon and Ceramic IR films engineered for comfort, privacy, and heat protection."
          items={[
            {
              title: "Carbon Film",
              description: "Enhanced privacy and UV protection with a sleek matte finish.",
              freeLabel: "Custom Quote",
              features: [
                "Enhanced privacy",
                "99% UV protection",
                "Clean dark appearance",
                "Affordable performance",
                "No signal interference"
              ],
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            },
            {
              title: "3M Ceramic IR",
              description: "Advanced infrared heat rejection for peak climate control and driving clarity.",
              freeLabel: "Custom Quote",
              features: [
                "Advanced heat rejection",
                "Infrared rejection",
                "99% UV protection",
                "Superior driving comfort",
                "No signal interference"
              ],
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            },
            {
              title: "Full Vehicle",
              description: "Complete window tinting coverage engineered specifically for luxury automotive glass.",
              freeLabel: "Custom Quote",
              features: [
                "Carbon or Ceramic IR",
                "Side glass and rear window",
                "99% UV protection",
                "By appointment only",
                "Precision cut fit"
              ],
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            }
          ]}
        />
      </div>

      <div id="calculator" data-webild-section="QuoteCalculator" data-webild-section-id="QuoteCalculator-1" data-section="quote">
        <QuoteCalculator />
      </div>

      <div id="gallery" data-webild-section="GalleryHalftoneRail" data-webild-section-id="GalleryHalftoneRail-1" data-section="gallery" data-scene>
        <GalleryHalftoneRail
          label="Installation Gallery"
          title="Precision tinting showcase"
          description="Completed window film installations for luxury and performance vehicles."
          items={[
            {
              title: "3M Ceramic IR Sedan",
              imageSrc: "https://img.b2bpic.net/free-photo/female-mechanic-giving-car-key-her-customer-auto-repair-shop_637285-7750.jpg",
              imageAlt: "Female mechanic giving car key to her customer in auto repair shop"
            },
            {
              title: "Full Carbon Tint SUV",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193142.jpg",
              imageAlt: "Close up on car care process"
            },
            {
              title: "Edge-to-Edge Coupe Finish",
              imageSrc: "https://img.b2bpic.net/free-photo/bike-shop-with-shop-assistant_23-2148138793.jpg",
              imageAlt: "Bike shop with shop assistant"
            },
            {
              title: "IR Heat Rejection Glass",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-black-new-car-with-doors-opened_23-2148332902.jpg",
              imageAlt: "Front view black new car with doors opened"
            },
            {
              title: "Custom Shade Application",
              imageSrc: "https://img.b2bpic.net/free-photo/man-working-car-detailing-coating-car_1303-30600.jpg",
              imageAlt: "Man working car detailing and coating car"
            },
            {
              title: "Micro-Edge Seamless Fit",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193145.jpg",
              imageAlt: "Close up on car care process"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialHalftoneLead" data-webild-section-id="TestimonialHalftoneLead-1" data-section="testimonial">
        <TestimonialHalftoneLead
          title="Delivering heat relief and modern privacy."
          items={[
            {
              quote: "The 3M Ceramic IR tint completely changed my sunny coastal drives. Heat is gone.",
              name: "Holly Fletcher",
              role: "Tesla Model Y Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-traveling-with-her-car_23-2149076721.jpg"
            },
            {
              quote: "Flawless installation on my rear and side windows. The cabin stays noticeably cooler even on warm afternoons in Huntington Beach.",
              name: "Nathan Bennett",
              role: "Porsche Macan Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-bearded-male-eyeglasses-with-tattoo-his-arm-using-portable-tablet-pc-back-seat-car_613910-12276.jpg"
            },
            {
              quote: "Outstanding heat rejection without interfering with my phone or navigation signals. The clean dark finish looks incredible.",
              name: "Hannah Barnes",
              role: "BMW M3 Driver",
              imageSrc: "https://img.b2bpic.net/free-photo/horizontal-shot-beautiful-young-caucasian-female-posing-front-seat-car-field_181624-38613.jpg"
            },
            {
              quote: "Booking by appointment made the process effortless. Precision film alignment and zero bubbles on every glass pane.",
              name: "Callum Ramirez",
              role: "Audi e-tron Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/rainy-road-trip-smiling-girl-car-highway-travel-interior_169016-67938.jpg"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCellRows" data-webild-section-id="FaqCellRows-1" data-section="faq">
        <FaqCellRows
          title="Before you book."
          items={[
            {
              title: "Are you a mobile window tinting service?",
              description: "No. All installations are performed at our dust-controlled Huntington Beach shop located at 16072 Malaga Ln to guarantee clean, flawless, bubble-free results."
            },
            {
              title: "Can I walk in for a quote or tint installation?",
              description: "We operate strictly by appointment only so every vehicle receives dedicated studio time and complete precision care. We do not accept walk-ins."
            },
            {
              title: "What is the legal window tint limit in California?",
              description: "California law permits 70% VLT on front side windows when paired with factory glass, while rear side and rear windows can be as dark as desired. We help you choose compliant films."
            },
            {
              title: "What is the difference between Carbon and 3M Ceramic IR film?",
              description: "Carbon tint delivers enhanced privacy and 99% UV protection with a sleek dark look, whereas 3M Ceramic IR film adds high-performance heat and infrared rejection without electronic signal interference."
            },
            {
              title: "How do I schedule an appointment for my vehicle?",
              description: "Use our online Quote Calculator & Booking tool above, or email us at octint.us@gmail.com. All service visits require advance appointment confirmation."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactSplitCell" data-webild-section-id="ContactSplitCell-1" data-section="contact">
        <ContactSplitCell
          title="Questions or custom inquiries?"
          submitText="Send message"
          successText="Thank you. We will reply to your inquiry shortly."
          imageSrc="https://img.b2bpic.net/free-photo/young-black-auto-mechanic-manager-discussing-about-car-breakdown-repair-workshop_637285-4241.jpg"
          imageAlt="Young black auto mechanic and manager discussing about car breakdown in repair workshop"
          sendingText="Submitting..."
          errorText="Unable to submit. Please try again."
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Vehicle Model",
            message: "Inquiry or Notes"
          }}
        />
      </div>
    </>
  );
}
