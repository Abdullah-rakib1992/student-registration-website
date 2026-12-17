
export default async (req) => {
  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ success: false, message: "Method not allowed" }),
      { status: 405 }
    );
  }

  try {
    const body = await req.json();

    const apiUrl = process.env.GOOGLE_API_URL;
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiUrl || !apiKey) {
      throw new Error("Server configuration missing");
    }

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...body,
        apiKey: apiKey
      }),
      redirect: "follow"
    });

    const result = await response.json();

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });

  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        message: "সার্ভারে সমস্যা হয়েছে। আবার চেষ্টা করুন।"
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};
