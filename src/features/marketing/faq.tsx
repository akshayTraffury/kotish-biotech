"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { Eyebrow } from "@/components/ui/section-heading";
import questions from "./faq.json";

const categories = ["General", "Products", "Orders"];

export function Faq() {
  const [active, setActive] = useState(0);
  const groupId = useId();

  return (
    <section id="faqs" className="wrap faq">
      <div className="faqhead">
        <div>
          <Eyebrow>FAQs</Eyebrow>
          <h2>A Little More<br />Clarity</h2>
          <p>Find answers to common questions about Kotish Biotech and our products.</p>
        </div>
        <div className="tabs" role="group" aria-label="FAQ topics">
          {categories.map((category, index) => (
            <button key={category} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{category}</button>
          ))}
        </div>
      </div>
      <div className="faqbody">
        <div>
          <h3>Still have questions?</h3>
          <p>Our team can help you check a product, request a quote or follow up on an order.</p>
          <Link className="btn" href="/contact/">Get in touch</Link>
        </div>
        <div>
          {questions.map((group, index) => (
            <div className="questionlist" key={categories[index]} hidden={index !== active}>
              {group.map(({ question, answer }, questionIndex) => (
                <details key={question} name={`${groupId}-${index}`} open={questionIndex === 0}>
                  <summary>{question}<Icon name="plus" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
