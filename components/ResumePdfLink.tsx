export const resumePdfHref = "/Anna-Makagonov-Resume.pdf";

export default function ResumePdfLink({
  className,
  children = "Résumé ↓ PDF",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={resumePdfHref}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
