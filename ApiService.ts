import { ApiClient } from './ApiClient';
import { ApiEndpointName, StatusCodes, SupportedHTTPMethods, EndpointPathDefinition } from './types';
import { apiEndpoints } from './apiEndpoints';

export class ApiService {
    private client: ApiClient;
    private endpointMap: Record<ApiEndpointName, EndpointPathDefinition>;
    private baseUrl: string;
    private defaultHeaders: Record<string, string>;
  
    constructor(baseApiUrl: string, defaultHeaders: Record<string, string>) {
      this.client = new ApiClient();
      this.baseUrl = baseApiUrl;
      this.defaultHeaders = defaultHeaders;
  
      if (!this.baseUrl) throw new Error('BASE_API_URL is not defined in .env');
  
      this.endpointMap = apiEndpoints.reduce(
        (map, ep) => {
          map[ep.name] = ep;
          return map;
        },
        {} as Record<ApiEndpointName, EndpointPathDefinition>,
      );
    }
  
    private resolvePath(path: string, pathParams?: Record<string, string>): string {
      if (!pathParams) return path;
      return Object.entries(pathParams).reduce((acc, [key, value]) => acc.replace(`{${key}}`, value), path);
    }
  
    private buildHeaders(token?: string, extraHeaders?: Record<string, string>) {
      const headers = { ...this.defaultHeaders, ...extraHeaders };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      return headers;
    }
  
    async call<TResponse>(
      endpointName: ApiEndpointName,
      token?: string,
      options?: {
        pathParams?: Record<string, string>;
        payload?: object;
        queryParams?: Record<string, string | number | boolean>;
        expectedStatus?: StatusCodes;
        headers?: Record<string, string>;
      },
    ): Promise<TResponse> {
      const endpoint = this.endpointMap[endpointName];
      if (!endpoint) throw new Error(`Unknown endpoint: ${endpointName}`);
  
      const relativeUrl = this.resolvePath(endpoint.path, options?.pathParams);
      let url = `${this.baseUrl}${relativeUrl}`;
  
      if (options?.queryParams && Object.keys(options.queryParams).length > 0) {
        const flatParams: Record<string, string> = {};
  
        for (const [key, value] of Object.entries(options.queryParams)) {
          flatParams[key] = String(value);
        }
  
        const search = new URLSearchParams(flatParams).toString();
        url += `?${search}`;
      }
  
      return this.client.executeRequest<TResponse>({
        method: endpoint.method as SupportedHTTPMethods,
        url,
        expectedStatusCode: options?.expectedStatus ?? StatusCodes.OK,
        payload: options?.payload,
        headers: this.buildHeaders(token, options?.headers),
      });
    }
  }