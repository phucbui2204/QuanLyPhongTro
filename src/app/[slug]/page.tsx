import { Metadata } from "next";
import { CATEGORIES } from "@/lib/mock-data";
import CategoryView from "./CategoryView";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "Không tìm thấy danh muc | Phongtro123",
    };
  }

  return {
    title: `${category.title} | Phongtro123.com`,
    description: category.description,
    openGraph: {
      title: category.title,
      description: category.description,
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  return <CategoryView category={category} />;
}
