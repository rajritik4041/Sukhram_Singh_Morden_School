import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { parentName, studentName, interestedClass, mobileNumber, email, message } = body;

    // Validate required fields
    if (!parentName || !studentName || !interestedClass || !mobileNumber) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Parent Name, Student Name, Class, Mobile)." },
        { status: 400 }
      );
    }

    // Phone format validation (simple Indian 10-digit check)
    const cleanPhone = mobileNumber.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const enquiryRecord = {
      id: `enq-${Date.now()}`,
      parentName: parentName.trim(),
      studentName: studentName.trim(),
      interestedClass,
      mobileNumber: mobileNumber.trim(),
      email: email ? email.trim() : "",
      message: message ? message.trim() : "",
      createdAt: new Date().toISOString(),
      status: "New",
    };

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully. School admissions office will contact you shortly.",
        enquiry: enquiryRecord,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your enquiry." },
      { status: 500 }
    );
  }
}

