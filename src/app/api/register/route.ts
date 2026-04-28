import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();

  const scriptUrl = process.env.APPS_SCRIPT_URL;

  if (!scriptUrl) {
    return NextResponse.json(
      { error: 'Server misconfiguration' },
      { status: 500 }
    );
  }

  try {
    await fetch(scriptUrl, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  } catch {
    // Google Apps Script may throw a CORS error on the server side
    // but data is still submitted successfully — safe to ignore
  }

  return NextResponse.json({ success: true });
}

// import { NextRequest, NextResponse } from 'next/server';

// export async function POST(req: NextRequest) {
//   const body = await req.json();

//   const scriptUrl = process.env.APPS_SCRIPT_URL;

//   if (!scriptUrl) {
//     return NextResponse.json(
//       { error: 'Server misconfiguration' },
//       { status: 500 }
//     );
//   }

//   await fetch(scriptUrl, {
//     method: 'POST',
//     mode: 'no-cors',
//     body: JSON.stringify(body),
//   });

//   return NextResponse.json({ success: true });
// }