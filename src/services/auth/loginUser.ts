/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import cookie from "cookie";
import { cookies } from "next/headers";
export const loginUser = async (
  _currentState: any,
  formData: FormData
): Promise<any> => {
  try {
    let accessToken = null;
    let refreshToken = null;

    const loginData = {
      email: formData.get("email"),
      password: formData.get("password"),
    };
    const res = await fetch(`${process.env.VITE_BACKEND_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    });

    const setCookieHeader = res.headers.getSetCookie();

    if (!setCookieHeader || setCookieHeader.length === 0) {
      throw new Error("No cookie header found");
    }

    setCookieHeader.forEach((singleCookie) => {
      const cookieObject = cookie.parseSetCookie(singleCookie);

      if (cookieObject.name === "accessToken") {
        accessToken = cookieObject;
      } else if (cookieObject.name === "refreshToken") {
        refreshToken = cookieObject;
      }
    });

    if (!accessToken) {
      throw new Error("Tokens not found in cookies");
    }

    if (!refreshToken) {
      throw new Error("Tokens not found in cookies");
    }

    const cookieStore = await cookies();

    cookieStore.set(accessToken);
    cookieStore.set(refreshToken);

    const result = await res.json();

    return result;
  } catch (error) {
    console.log(error);
  }
  return { error: "Login failed." };
};
