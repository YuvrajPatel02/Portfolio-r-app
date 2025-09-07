
import { indexFooterQuotes } from "@/constants/indexFooterQuote";

export const MappedParagraph = () => {
   return (
<p className="mt-16 text-xs max-w-5xl text-center leading-relaxed text-white">
  {indexFooterQuotes.map((part,i) =>
    part.break ? (
      <br key={i} />
    ) : (
      <span key={i} className={part.small ? "text-[0.5rem]" : ""}>
        {part.text}{" "}
      </span>
    )
  )}
</p>
 );
 };





