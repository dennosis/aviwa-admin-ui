import { httpClient } from "@/infra/http/httpClient";
import { createContext } from "react";

export const HttpClientContext = createContext(httpClient);
