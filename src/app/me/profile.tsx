"use client";

import accountApiRequest from "@/apiRequests/account";
import { useAppContext } from "@/app/AppProvider";
import envConfig from "@/config";
import { useEffect } from "react";

export default function Profile() {
  const { sessionToken } = useAppContext();
  useEffect(() => {
    const fechRequest = async () => {
      const result = await accountApiRequest.me(sessionToken!);
      console.log(result);
      
    };
    fechRequest();
  }, [sessionToken]);
  return <div>profile</div>;
}
