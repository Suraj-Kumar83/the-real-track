
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const allowedEnquiryTypes = [
  "buy",
  "rent",
  "sell",
  "general",
];

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Extract and sanitize form values
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const enquiryType = String(
      body.enquiryType ?? ""
    ).trim();
    const message = String(body.message ?? "").trim();

    // Validate required fields
    if (!name || !phone || !enquiryType || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields.",
        },
        { status: 400 }
      );
    }

    // Validate field lengths
    if (
      name.length > 100 ||
      phone.length > 20 ||
      email.length > 254 ||
      message.length > 3000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more fields exceed the allowed length.",
        },
        { status: 400 }
      );
    }

    // Validate email if provided
    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Validate enquiry type
    if (!allowedEnquiryTypes.includes(enquiryType)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please select a valid enquiry type.",
        },
        { status: 400 }
      );
    }

    // Save enquiry to Supabase
    const { error } = await supabaseAdmin
      .from("property_enquiries")
      .insert({
        name,
        phone,
        email: email || null,
        enquiry_type: enquiryType,
        message,
      });

    // Handle database errors
    if (error) {
      console.error("Supabase enquiry error:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Unable to save your enquiry. Please try again.",
        },
        { status: 500 }
      );
    }

    // Successful submission
    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully.",
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}
