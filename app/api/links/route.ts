import { NextResponse, NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import Link from "@/models/Link";
import { isValidCode, isValidUrl } from "@/lib/validation";

const generateCode = () => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const len = 6 + Math.floor(Math.random() * 3);
  return Array.from(
    { length: len },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join("");
};

export const GET = async () => {
  await connectDB();
  const links = await Link.find().sort({ createdAt: -1 });
  return NextResponse.json(links);
};

export const POST = async (req: NextRequest) => {
  await connectDB();
  const body = await req.json();
  const url = body?.url;
  let code = body?.code;

  if (!url || !isValidUrl(url)) {
    return new NextResponse("Invalid URL", { status: 400 });
  }

  if (code) {
    if (!isValidCode(code))
      return new NextResponse("Invalid code format", { status: 400 });
    const exists = await Link.findOne({ code });
    if (exists) return new NextResponse("Code exists", { status: 409 });
  } else {
    for (let i = 0; i < 5; i++) {
      const candidate = generateCode();
      const exists = await Link.findOne({ code: candidate });
      if (!exists) {
        code = candidate;
        break;
      }
    }
    if (!code)
      return new NextResponse("Could not generate code", { status: 500 });
  }

  const link = await Link.create({ code, url });
  return NextResponse.json(link, { status: 201 });
};
