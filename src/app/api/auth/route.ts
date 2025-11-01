import { cookies } from "next/headers";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const res = await request.json();
  const sessionToken = res.sessionToken as string;
  if (!sessionToken) {
    return Response.json(
      { message: "Không nhận được session token" },
      {
        status: 400,
      }
    );
  }
  cookieStore.set({
    name: "sessionToken",
    value: sessionToken,
    httpOnly: true,
    path: "/",
    secure: process.env.NODE_ENV === "production",
  });
  return Response.json(res, {
    status: 200,
    // headers: {
    //   "Set-Cookie": `sessionToken=${sessionToken}; Path=/; HttpOnly`,
    // },
  });
}
