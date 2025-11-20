import { connectDB } from "@/lib/mongoose";
import Link from "@/models/Link";
import { notFound, redirect } from "next/navigation";
import { isValidCode } from "@/lib/validation";

export const dynamic = "force-dynamic";

const RedirectPage = async ({ params }: { params: { code: string } }) => {
  const { code } = await params;
  await connectDB();

  if (!isValidCode(code)) return notFound();

  const link = await Link.findOne({ code });
  if (!link) return notFound();

  await Link.updateOne(
    { code },
    { $inc: { totalClicks: 1 }, $set: { lastClicked: new Date() } }
  );

  redirect(link.url);
};

export default RedirectPage;
