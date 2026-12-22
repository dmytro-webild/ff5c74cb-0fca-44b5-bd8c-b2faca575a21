import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import MetricsSparkTiles from "@/components/sections/metrics/MetricsSparkTiles";
import TestimonialGlassSlider from "@/components/sections/testimonial/TestimonialGlassSlider";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="AI Resources for Creators"
          title="Create Smarter and Grow Faster Online"
          mutedTitle="Grow Faster Online"
          description="Instant access to AI-powered scripts, hooks, and content plans for YouTubers and TikTok creators."
          primaryButton={{
            text: "Get Started",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "View Packs",
            href: "#services"
          }}
          variant="board"
          dashboard={{
            appName: "ViralVault AI",
            menuLabel: "Library",
            navItems: [
              {
                label: "Vault Overview",
                icon: "overview"
              },
              {
                label: "Video Scripts",
                icon: "file"
              },
              {
                label: "Viral Hooks",
                icon: "star"
              },
              {
                label: "Content Calendar",
                icon: "calendar"
              },
              {
                label: "Analytics",
                icon: "chart"
              }
            ],
            activeIndex: 0,
            generalLabel: "Account",
            generalItems: [
              {
                label: "Settings",
                icon: "settings"
              },
              {
                label: "Help Center",
                icon: "help"
              }
            ],
            pageTitle: "Creator Vault",
            greeting: "Welcome back, Creator",
            subline: "Your weekly content assets are ready to use.",
            stats: [
              {
                label: "Total Assets",
                value: "400+",
                delta: "+35%",
                points: [
                  10,
                  15,
                  12,
                  18,
                  22,
                  28,
                  35,
                  42
                ]
              },
              {
                label: "Avg Hook Views",
                value: "45.2K",
                delta: "+18%",
                points: [
                  12,
                  18,
                  25,
                  30,
                  34,
                  39,
                  45,
                  48
                ]
              }
            ],
            chart: {
              title: "Monthly Reach Growth",
              legend: [
                "Views",
                "Target"
              ],
              bars: [
                {
                  label: "Jan",
                  value: 15000,
                  target: 20000
                },
                {
                  label: "Feb",
                  value: 28000,
                  target: 25000
                },
                {
                  label: "Mar",
                  value: 42000,
                  target: 35000
                },
                {
                  label: "Apr",
                  value: 65000,
                  target: 50000
                },
                {
                  label: "May",
                  value: 89000,
                  target: 70000
                },
                {
                  label: "Jun",
                  value: 120000,
                  target: 100000
                }
              ]
            },
            table: {
              title: "New Content Packs",
              columns: [
                "Pack Title",
                "Status"
              ],
              rows: [
                {
                  title: "250 Video Hooks",
                  meta: "Hook Collection",
                  value: "Ready"
                },
                {
                  title: "50 Short Scripts",
                  meta: "Script Pack",
                  value: "Ready"
                },
                {
                  title: "30-Day Content Plan",
                  meta: "Calendar Pack",
                  value: "Updated"
                }
              ]
            },
            promo: {
              title: "Complete Bundle",
              text: "Get all digital packs for €19.99 total.",
              progress: 0.85,
              button: {
                text: "Get Bundle",
                href: "#pricing"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Digital Library"
          variant="status"
          title="Ready Content Packs for Creator Growth"
          mutedTitle="for Creator Growth"
          description="Everything you need to scale your presence across platforms with instant access to AI powered scripts, hooks, and calendars."
          items={[
            {
              title: "Short-Form Creators",
              heading: "Stop struggling for viral ideas",
              description: "Get 100 short video concepts and 250 high converting hooks to captivate audiences.",
              points: [
                "100 short video concepts",
                "250 high converting hooks",
                "Instant audience growth"
              ],
              panel: {
                variant: "status",
                icon: "rocket",
                title: "Viral Packs",
                meta: "Instant Access",
                rows: [
                  {
                    name: "100 Video Ideas",
                    status: "Ready",
                    tone: "done"
                  },
                  {
                    name: "250 Video Hooks",
                    status: "Ready",
                    tone: "done"
                  },
                  {
                    name: "Starter Guide",
                    status: "Included",
                    tone: "pending"
                  }
                ],
                note: "Hooks engineered to maximize audience watch time and engagement across platforms.",
                action: "Get Hooks Pack"
              }
            },
            {
              title: "YouTube Scripting",
              heading: "Production ready video scripts",
              description: "50 crafted scripts and a faceless guide to build high yield video channels fast.",
              points: [
                "50 ready video scripts",
                "Faceless starter guide",
                "Save hours writing"
              ],
              panel: {
                variant: "metrics",
                icon: "file",
                title: "Script Yield",
                meta: "Weekly Output",
                stats: [
                  {
                    label: "Scripts",
                    value: "50+",
                    delta: "+100%"
                  },
                  {
                    label: "Time Saved",
                    value: "25 hrs",
                    delta: "per week"
                  }
                ],
                chart: [
                  4,
                  6,
                  8,
                  10,
                  12,
                  15,
                  20
                ],
                chartType: "bars",
                action: "View Scripts"
              }
            },
            {
              title: "Content Planning",
              heading: "Plan a full month of videos",
              description: "A 30 day content calendar mapped out to keep your uploads consistent and effective.",
              points: [
                "30 day content calendar",
                "Structured posting schedule",
                "Consistent audience reach"
              ],
              panel: {
                variant: "timeline",
                icon: "calendar",
                title: "Launch Plan",
                meta: "30 Day Plan",
                steps: [
                  {
                    name: "Select Niche",
                    time: "Day 1",
                    done: true
                  },
                  {
                    name: "Deploy Video Hooks",
                    time: "Day 2",
                    done: true
                  },
                  {
                    name: "Publish Daily Shorts",
                    time: "Day 3-30",
                    done: true
                  },
                  {
                    name: "Analyze Channel Growth",
                    time: "Day 30",
                    done: false
                  }
                ],
                action: "Get Calendar"
              }
            },
            {
              title: "Complete Bundle",
              heading: "Everything in one total kit",
              description: "Access all resources, guides, and updates to scale your video channels efficiently.",
              points: [
                "Complete content bundle",
                "Monthly membership access",
                "All in one resource kit"
              ],
              panel: {
                variant: "metrics",
                icon: "grid",
                title: "Resource Vault",
                meta: "All Included",
                stats: [
                  {
                    label: "Resources",
                    value: "400+",
                    delta: "All-in-One"
                  },
                  {
                    label: "Bundle Price",
                    value: "€19.99",
                    delta: "Best Value"
                  }
                ],
                chart: [
                  10,
                  25,
                  45,
                  70,
                  95,
                  120,
                  150
                ],
                chartType: "line",
                action: "Unlock Bundle"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label="Flexible Access"
          title="Choose Your"
          mutedTitle="Success Plan"
          description="Simple, transparent pricing for every stage of your creator journey. Access AI-powered scripts and content tools instantly."
          items={[
            {
              name: "Starter Pack",
              price: "€4.99",
              period: "one-time",
              description: "Essential tools for short-form video growth.",
              features: [
                "100 Video Ideas",
                "250 Video Hooks",
                "Immediate access"
              ],
              button: {
                text: "Buy Now",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/tablet-makeup-supplies_23-2147710713.jpg",
              imageAlt: "Tablet and makeup supplies"
            },
            {
              name: "Creator Bundle",
              price: "€19.99",
              period: "one-time",
              description: "The complete toolkit for professional creator scale.",
              features: [
                "100 Video Ideas",
                "250 Video Hooks",
                "50 Ready Scripts",
                "Faceless Guide",
                "30-Day Calendar"
              ],
              button: {
                text: "Buy Now",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/business-woman-working-office_23-2148162624.jpg",
              imageAlt: "Business woman working in the office"
            },
            {
              name: "Monthly Pass",
              price: "€9.99",
              period: "/month",
              description: "Continuous fresh AI scripts and video templates.",
              features: [
                "Everything in Creator Bundle",
                "New weekly content packs",
                "Priority script updates",
                "Creator community access"
              ],
              button: {
                text: "Join Now",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/female-filmmaker-editing-montage-video-clips-with-creative-software_482257-119137.jpg",
              imageAlt: "Female filmmaker editing montage and video clips with creative software"
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsSparkTiles" data-webild-section-id="MetricsSparkTiles-1" data-section="metrics">
        <MetricsSparkTiles
          tag="Creator Growth"
          title="Proven Results for Viral Creators"
          mutedTitle="for Viral Creators"
          description="Equipping YouTubers and TikTok creators with viral hooks, scripts, and content strategies."
          items={[
            {
              value: 100,
              suffix: "+",
              label: "Video concepts"
            },
            {
              value: 250,
              suffix: "+",
              label: "Attention hooks"
            },
            {
              value: 50,
              suffix: "+",
              label: "Ready scripts"
            },
            {
              value: 4.9,
              decimals: 1,
              suffix: "/5",
              label: "Average rating"
            }
          ]}
          feature={{
            variant: "spark",
            label: "Average retention gain",
            value: 340,
            prefix: "+",
            suffix: "%",
            delta: "+28%",
            points: [
              12,
              18,
              25,
              32,
              45,
              60,
              78,
              95
            ],
            imageSrc: "https://img.b2bpic.net/free-photo/remotely-working-company-financial-advisor-analyzing-statistical-graphs_482257-92945.jpg",
            imageAlt: "Remotely working company financial advisor analyzing statistical graphs"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassSlider" data-webild-section-id="TestimonialGlassSlider-1" data-section="testimonial">
        <TestimonialGlassSlider
          label="Creator Feedback"
          title="Join thousands of creators who grow faster."
          mutedTitle="who grow faster."
          description="Hear how ViralVault AI helps YouTubers and TikTok creators streamline video scripts, hooks, and content schedules."
          items={[
            {
              quote: "ViralVault AI gave me 250 high-converting hooks that doubled my TikTok engagement in the first week.",
              name: "Abigail Ramirez",
              role: "Creator, VlogMaster",
              metric: "+150k views",
              imageSrc: "https://img.b2bpic.net/free-photo/vlogger-recording-video-using-professional-microphone_482257-7846.jpg"
            },
            {
              quote: "Using the 50 ready-to-use scripts saved our video team dozens of hours every single month.",
              name: "Ethan Brooks",
              role: "Manager, GrowthBox",
              metric: "10x faster",
              imageSrc: "https://img.b2bpic.net/free-photo/famous-photographer-recording-lens-review-photography-vlog-camera-lens-technology-digital-recording-social-media-influencer-content-creator-professional-studio-podcast-vlogging-blogging_482257-3672.jpg"
            },
            {
              quote: "The 30-day content calendar transformed how I plan YouTube Shorts. Growth has been completely effortless.",
              name: "Priya Kelly",
              role: "Influencer, StyleDaily",
              metric: "30 days set",
              imageSrc: "https://img.b2bpic.net/free-photo/older-woman-working-laptop-home-wearing-headphones_23-2148740667.jpg"
            },
            {
              quote: "The faceless YouTube guide and short-form video ideas gave our theme pages an incredible boost.",
              name: "Kevin Hayes",
              role: "Strategist, CreativeLab",
              metric: "2x growth",
              imageSrc: "https://img.b2bpic.net/free-photo/tech-expert-assessing-laptop-performance-talking-about-components_482257-116636.jpg"
            },
            {
              quote: "Complete content creator bundle is easily the best investment I have made for my digital channel.",
              name: "Lauren Price",
              role: "YouTuber, TechReview",
              metric: "100+ ideas",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-phone-selfie-stick-used-by-girl-apartment-vlog_482257-119120.jpg"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Support"
          title="Frequently Asked Questions"
          mutedTitle="for creators."
          description="Everything you need to know about getting started."
          items={[
            {
              question: "Can I use these scripts for any niche?",
              answer: "Yes, our content packs are designed to be adaptable for diverse niches from tech to lifestyle."
            },
            {
              question: "Is the content original?",
              answer: "Every script and idea generated by our AI is carefully reviewed for originality before packaging."
            },
            {
              question: "What happens after purchase?",
              answer: "You will receive secure access to your downloadable documents immediately via our platform."
            },
            {
              question: "Do I need to be a professional editor?",
              answer: "No, our starter guides are written to be easy to understand for beginners and pros alike."
            },
            {
              question: "How often is new content added?",
              answer: "We update our digital resource library with fresh video hooks, scripts, and content calendars regularly."
            }
          ]}
          contactCard={{
            title: "Still have questions?",
            description: "Our creator support team is ready to help you grow your audience.",
            button: {
              text: "Contact Support",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/table-with-content-creator-stuff-camera-microphone-camera-lens-headphones-working-from-home_1268-17366.jpg",
            imageAlt: "Table with content creator stuff. Camera, microphone, camera lens and headphones. Working from home"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Launch Today"
          title="Scale your creator reach today"
          mutedTitle="reach today"
          nameLabel="Creator Name"
          emailLabel="Email Address"
          companyLabel="Channel Handle"
          messageLabel="Your Message"
          submitText="Contact Support"
          variant="reply"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-laptop_23-2149249751.jpg",
              imageAlt: "Medium shot smiley woman with laptop",
              initials: "LP"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-tattooed-freelancer-holds-coffee-from-take-away-paper-cup-while-looking-his-computer-display-with-midi-music-controller-home-desktop-with-smart-phone-it_346278-1820.jpg",
              imageAlt: "Top view of tattooed freelancer holds coffee from take away paper cup while looking on his computer display with midi music controller at home desktop with smart phone on it.",
              initials: "OT"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-athletic-fitness-woman-recording-video-herself-digital-camera-creating_1258-253403.jpg",
              imageAlt: "Vertical shot of athletic fitness woman recording video of herself on digital camera creating",
              initials: "PK"
            }
          ]}
          note="Fast response time"
          successText="Message sent! We will reach out soon."
          sendingText="Sending message..."
          errorText="Not sent, please try again"
          placeholders={{
            name: "Owen Turner",
            company: "@yourhandle or channel",
            message: "Tell us about your content goals or questions about ViralVault AI resources."
          }}
        />
      </div>
    </>
  );
}
