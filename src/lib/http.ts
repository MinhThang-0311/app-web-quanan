import envConfig from "@/config";

type customOptions = RequestInit & {
  baseURL?: string | undefined;
};

class HttpError extends Error {
  status: number;
  payload: any;
  constructor(message: string, status: number, payload: any) {
    super("http error: " + message);
    this.status = status;
    this.payload = payload;
  }
}

const request = async <Response>(
  method: "GET" | "PUT" | "POST" | "DELETE",
  url: string,
  options: customOptions | undefined
) => {
  const body = options?.body ? JSON.stringify(options.body) : undefined;
  const baseHeaders = {
    "Content-Type": "application/json",
  };
  // Nếu không truyền baseURL thì lấy từ envConfig nếu truyền baseURL rỗng thì đồng nghĩ với việc gọi API từ next server
  const baseURL =
    options?.baseURL === undefined
      ? envConfig.NEXT_PUBLIC_API_ENDPOINT
      : options.baseURL;

  const fullUrl = url.startsWith("/")
    ? `${baseURL}${url}`
    : `${baseURL}/${url}`;

  const res = await fetch(fullUrl, {
    ...options,
    headers: { ...baseHeaders, ...options?.headers },
    method,
    body,
  });

  const payload: Response = await res.json();

  const data = {
    status: res.status,
    payload,
  };

  if (!res.ok) {
    throw new HttpError("Request failed", res.status, data);
  }

  return data;
};

const Http = {
  get<Response>(
    url: string,
    options?: Omit<customOptions, "body"> | undefined
  ) {
    return request<Response>("GET", url, options);
  },
  post<Response>(
    url: string,
    body: any,
    options?: Omit<customOptions, "body"> | undefined
  ) {
    return request<Response>("POST", url, { ...options, body });
  },
  put<Response>(
    url: string,
    body: any,
    options?: Omit<customOptions, "body"> | undefined
  ) {
    return request<Response>("PUT", url, { ...options, body });
  },
  delete<Response>(
    url: string,
    body: any,
    options?: Omit<customOptions, "body"> | undefined
  ) {
    return request<Response>("DELETE", url, { ...options, body });
  },
};

export default Http;
