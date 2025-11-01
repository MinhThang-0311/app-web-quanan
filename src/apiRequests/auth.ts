import Http from "@/lib/http";
import {
  LoginBodyType,
  LoginResType,
  RegisterBodyType,
} from "@/schemaValidations/auth.schema";
import { register } from "module";

const authApiRequests = {
  login: (body: LoginBodyType) => Http.post<LoginResType>("/auth/login", body),
  register: (body: RegisterBodyType) =>
    Http.post<LoginResType>("/auth/register", body),
  auth: (body: { sessionToken: string }) =>
    Http.post("/api/auth", body, {
      baseURL: "",
    }),
};

export default authApiRequests;
