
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
      throw new Error("GOOGLE_API_URL বা GOOGLE_API_KEY পাওয়া যায়নি");
    }

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...body,
        apiKey: apiKey
      }),
      redirect: "follow"
    });

    const raw = await response.text();

    let result;
    try {
      result = JSON.parse(raw);
    } catch (e) {
      throw new Error(
        "Google API JSON দেয়নি। HTTP: " +
        response.status + " | " + raw.slice(0, 250)
      );
    }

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
        message: error.message
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};
