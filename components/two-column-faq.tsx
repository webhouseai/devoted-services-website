import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

export type FaqItem = {
  id: string
  question: string
  answer: string | string[]
}

export type TwoColumnFaqProps = {
  items: FaqItem[]
  /** Shown above the accordion in uppercase / primary style */
  eyebrow?: string
  title?: string
  titleId?: string
  className?: string
  sectionClassName?: string
}

function faqAnswerToParagraphs(answer: string | string[]): string[] {
  return Array.isArray(answer) ? answer : [answer]
}

function FaqColumn({
  items,
  colIndex,
  singleItemLayout,
}: {
  items: FaqItem[]
  colIndex: 0 | 1
  singleItemLayout: boolean
}) {
  if (items.length === 0) return null

  return (
    <div
      className={cn(
        "min-w-0",
        !singleItemLayout && colIndex === 0 && "md:border-r md:border-border"
      )}
    >
      <Accordion
        multiple
        keepMounted
        className="flex flex-col gap-0 border-0 bg-transparent p-0 shadow-none rounded-none overflow-visible"
      >
        {items.map((item, itemIndex) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            id={`faq-${item.id}`}
            className={cn(
              "relative z-0 border border-border bg-background shadow-none first:mt-0 not-first:relative not-first:-mt-px not-first:z-10 data-open:bg-muted/50",
              "first:last:rounded-md",
              "first:not:last:rounded-t-md first:not:last:rounded-b-none",
              "last:not:first:rounded-b-md last:not:first:rounded-t-none",
              "[&:not(:first-child):not(:last-child)]:rounded-none",
              !singleItemLayout && colIndex === 0 && "md:rounded-r-none md:border-r-0",
              !singleItemLayout && colIndex === 1 && "md:rounded-l-none md:border-l-0",
              !singleItemLayout &&
                colIndex === 1 &&
                itemIndex === 0 &&
                "max-md:relative max-md:z-20 max-md:!-mt-px"
            )}
          >
            <AccordionTrigger className="px-4 text-base font-semibold text-foreground md:px-5">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="px-4 text-base leading-relaxed text-muted-foreground md:px-5 md:text-[1.02rem]">
              {faqAnswerToParagraphs(item.answer).map((paragraph, i) => (
                <p key={`${item.id}-p${i}`}>{paragraph}</p>
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

/**
 * FAQ accordion in two columns on `md+`: items fill the first column, then the second
 * (e.g. 5 → 3 + 2, 2 → 1 + 1). On small screens columns stack; borders overlap with `-mt-px`
 * so joins stay a single 1px line.
 */
export function TwoColumnFaq({
  items,
  eyebrow,
  title,
  titleId,
  className,
  sectionClassName,
}: TwoColumnFaqProps) {
  if (items.length === 0) return null

  const splitAt = Math.ceil(items.length / 2)
  const columnLeft = items.slice(0, splitAt)
  const columnRight = items.slice(splitAt)
  const singleItemLayout = items.length === 1

  return (
    <section
      className={cn("border-t border-border bg-muted/25 py-14 md:py-20", sectionClassName)}
      aria-labelledby={title && titleId ? titleId : undefined}
    >
      <div className={cn("site-container w-full", className)}>
        {eyebrow ? (
          <p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-primary">
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h2 id={titleId} className="mt-2 text-center text-balance">
            {title}
          </h2>
        ) : null}

        <div
          className={cn("mt-8", !singleItemLayout && "grid grid-cols-1 gap-0 md:grid-cols-2")}
        >
          <FaqColumn items={columnLeft} colIndex={0} singleItemLayout={singleItemLayout} />
          {singleItemLayout ? null : (
            <FaqColumn items={columnRight} colIndex={1} singleItemLayout={false} />
          )}
        </div>
      </div>
    </section>
  )
}
