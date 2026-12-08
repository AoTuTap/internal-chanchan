import { notFound } from "next/navigation";
import { SectionPreview } from "@/components/section-preview";
import { financePreview } from "@/features/finance/preview";
import { salesPreview } from "@/features/sales/preview";
import { reportsPreview } from "@/features/reports/preview";
import { socialPreview } from "@/features/social/preview";
import { designPreview } from "@/features/design/preview";

const pages = {
  "finance": financePreview,
  "sales": salesPreview,
  "reports": reportsPreview,
  "social": socialPreview,
  "design": designPreview,
};

type Props = { params: Promise<{ section: string }> };

export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}

export const dynamicParams = false;

async function getPage(params: Props["params"]) {
  const { section } = await params;
  if (!Object.hasOwn(pages, section)) notFound();
  return pages[section as keyof typeof pages];
}

export async function generateMetadata({ params }: Props) {
  const page = await getPage(params);
  return { title: `Chan Chan · ${page.title}` };
}

export default async function SectionPage({ params }: Props) {
  const page = await getPage(params);
  return <SectionPreview {...page} />;
}
