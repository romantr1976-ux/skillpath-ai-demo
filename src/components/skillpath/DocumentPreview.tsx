import { Card, CardTitle } from "@/components/ui/Card";

type DocumentPreviewProps = {
  title: string;
  content: string | string[];
};

export function DocumentPreview({ title, content }: DocumentPreviewProps) {
  return (
    <Card>
      <CardTitle>{title}</CardTitle>
      {Array.isArray(content) ? (
        <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
          {content.map((item) => (
            <li key={item} className="rounded-lg bg-slate-50 p-3">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <pre className="mt-4 whitespace-pre-wrap rounded-lg bg-slate-50 p-4 font-sans text-sm leading-6 text-slate-700">
          {content}
        </pre>
      )}
    </Card>
  );
}

