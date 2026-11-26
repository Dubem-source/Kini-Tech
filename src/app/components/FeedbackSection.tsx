"use client";

type Testimonial = {
  quote: string;
  author: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I hired Emmanuel to design and develop my company’s website, and I couldn’t be more pleased with the results. The design was sleek and modern, and the website functions flawlessly. The process was smooth, and communication was always clear.",
    author: "David Samuel",
  },
  {
    quote:
      "Working With Emmanuel Was an Exceptional Experience from start to finish. He took the time to understand my vision and delivered a website that exceeded my expectations. The design is stunning, and the functionality is top-notch. I highly recommend his services.",
    author: "Sarah Johnson",
  },
  {
    quote:
      "Emmanuel is incredibly professional and proactive. They transformed my outdated website into something fresh, responsive, and user friendly. I highly recommend their services.",
    author: "Anthony Smith",
  },
];

export default function FeedbackSection() {
  return (
    <section className="relative overflow-hidden bg-[#F9F9F8] py-16 text-neutral-900 md:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="text-center">
          <div
            className="mx-auto h-[2px] w-7 rounded-full bg-[#FF6B00]"
            aria-hidden="true"
          />
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#1E2530] sm:text-3xl lg:text-[36px]">
            Feedback From <span className="text-[#FF6B00]">My Clients</span>
          </h2>
        </div>

        {/* Three Testimonial Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.author}
              className="flex flex-col justify-between rounded-xl border border-neutral-200/80 bg-[#FCFCFB] p-7 shadow-[0_2px_14px_rgba(0,0,0,0.02)] transition-colors hover:border-orange-200 hover:bg-white sm:p-8"
            >
              <div>
                {/* Orange Opening Quote Icon */}
                <svg
                  viewBox="0 0 28 22"
                  fill="currentColor"
                  className="h-5 w-6 text-[#FF6B00]"
                  aria-hidden="true"
                >
                  <path d="M11.6 1.5C6.2 3.2 2.4 7.7 2.4 13.3c0 4.2 2.6 7.2 6.2 7.2 3.1 0 5.4-2.3 5.4-5.3 0-2.9-2.1-5.1-4.9-5.1-.7 0-1.4.1-2 .4.5-2.8 2.6-5.2 5.7-6.3L11.6 1.5Zm14.2 0c-5.4 1.7-9.2 6.2-9.2 11.8 0 4.2 2.6 7.2 6.2 7.2 3.1 0 5.4-2.3 5.4-5.3 0-2.9-2.1-5.1-4.9-5.1-.7 0-1.4.1-2 .4.5-2.8 2.6-5.2 5.7-6.3l-1.2-2.7Z" />
                </svg>

                <p className="mt-4 text-left text-sm leading-relaxed text-neutral-600 sm:text-[14.5px]">
                  {item.quote}
                </p>
              </div>

              <div className="mt-7">
                <div
                  className="h-[2px] w-5 rounded-full bg-[#FF6B00]"
                  aria-hidden="true"
                />
                <h3 className="mt-2.5 text-sm font-bold text-[#1E2530]">
                  {item.author}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
