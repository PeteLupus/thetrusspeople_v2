'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';
import SectionHeader from '@/components/ui/SectionHeader';
import Accordion from '@/components/ui/Accordion';
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIALS_SECTION, PHONE, PHONE_HREF, FAQ_ITEMS } from '@/lib/constants';
import { fadeInUp } from '@/lib/utils';

// FAQPage structured data, built from the same FAQ_ITEMS the accordion renders.
const FAQ_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.title,
        acceptedAnswer: { '@type': 'Answer', text: item.content },
    })),
};

export default function FAQPage() {
    return (
        <div className="pt-[80px]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
            />
            {/* Page Header */}
            <section className="bg-warm-white py-16 md:py-24">
                <div className="mx-auto max-w-[1400px] px-6">
                    <motion.div variants={fadeInUp} initial="hidden" animate="visible">
                        <SectionHeader
                            label="Frequently Asked Questions"
                            title="Everything You Need to Know"
                            description="Questions about lead times, delivery, products, or engineering standards — answered."
                        />
                    </motion.div>
                </div>
            </section>

            {/* FAQ Accordion */}
            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-[900px] px-6">
                    <ScrollReveal>
                        <Accordion items={FAQ_ITEMS} />
                    </ScrollReveal>
                </div>
            </section>

            {/* Testimonials */}
            <section className="bg-warm-white py-16 md:py-24">
                <div className="mx-auto max-w-[1400px] px-6">
                    <ScrollReveal>
                        <SectionHeader
                            label={TESTIMONIALS_SECTION.label}
                            title="What Our Clients Say"
                            description={TESTIMONIALS_SECTION.description}
                        />
                    </ScrollReveal>
                    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {TESTIMONIALS.map((testimonial, i) => (
                            <ScrollReveal key={i} delay={i * 0.05}>
                                <div className="flex h-full flex-col rounded-xl border border-border bg-white p-8">
                                    <div className="mb-4 flex gap-1">
                                        {Array.from({ length: testimonial.stars }).map((_, j) => (
                                            <Star key={j} className="h-4 w-4 fill-terracotta text-terracotta" />
                                        ))}
                                    </div>
                                    <p className="mb-6 flex-1 text-base italic leading-relaxed text-text-light">
                                        &ldquo;{testimonial.text}&rdquo;
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta text-sm font-semibold text-white">
                                            {testimonial.initials}
                                        </div>
                                        <div>
                                            <p className="font-heading text-sm font-semibold text-charcoal">
                                                {testimonial.author}
                                            </p>
                                            <p className="text-xs text-text-light">{testimonial.company}</p>
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-charcoal py-16 md:py-24">
                <div className="mx-auto max-w-[1400px] px-6 text-center">
                    <ScrollReveal>
                        <h2 className="mb-4 font-heading text-3xl font-bold text-white md:text-4xl">
                            Still Have Questions?
                        </h2>
                        <p className="mx-auto mb-8 max-w-xl text-base text-gray-300">
                            Call us on{' '}
                            <a href={PHONE_HREF} data-place="faq" className="text-terracotta hover:underline">
                                {PHONE}
                            </a>{' '}
                            or send us your plans and our team will get back to you.
                        </p>
                        <Button variant="primary" href="/quote">
                            Get a Free Quote
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
}
