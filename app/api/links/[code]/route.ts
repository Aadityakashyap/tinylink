import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import Link from "@/models/Link";
import { isValidCode } from "@/lib/validation";

export const GET = async (
  _req: Request,
  { params }: { params: { code: string } }
) => {
  await connectDB();
  const { code } = params;
  if (!isValidCode(code)) return new NextResponse("Not found", { status: 404 });

  const link = await Link.findOne({ code });
  if (!link) return new NextResponse("Not found", { status: 404 });
  return NextResponse.json(link);
};

export const DELETE = async (
  _req: Request,
  { params }: { params: { code: string } }
) => {
  await connectDB();
  const { code } = await params;
  if (!isValidCode(code)) return new NextResponse("Not found", { status: 404 });

  const result = await Link.deleteOne({ code });
  if (result.deletedCount === 0)
    return new NextResponse("Not found", { status: 404 });
  return new NextResponse(null, { status: 204 });
};
