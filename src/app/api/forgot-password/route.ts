import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { sendEmail, resetPasswordEmailTemplate } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email } = await req.json();
    if (!email) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    const user = await User.findOne({ email });

    // Always return success to avoid user enumeration
    if (!user) {
      return NextResponse.json({
        message: "If that email is registered, you'll receive a reset link shortly.",
      });
    }

    const rawToken = user.generateResetPasswordToken();
    await user.save();

    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${rawToken}`;
    await sendEmail({
      to: email,
      subject: "Reset your password",
      html: resetPasswordEmailTemplate(user.name, resetUrl),
    });

    return NextResponse.json({
      message: "If that email is registered, you'll receive a reset link shortly.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
