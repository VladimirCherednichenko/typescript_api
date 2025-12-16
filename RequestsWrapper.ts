import { ApiService } from './ApiService';
import { ApiEndpointName, StatusCodes } from './types';

// Placeholder types - replace with your actual types
type TokenPermissions = any;
type UserData = any;
type CompanyResData = any;
type entityStatus = any;
type CompaniesResData = any;
type ErrorsResponse = any;
type CompanySuites = any;
type ThemeResponse = any;
type CreateUser = any;
type CompanyUpdateData = any;
type CompanyAppSettingsPayload = any;
type CompanyReqData = any;
type RolesResponse = any;

/**
 * Legacy RequestsWrapper class - kept for backward compatibility
 * For JSONPlaceholder API, use JsonPlaceholderWrapper instead
 * This class contains placeholder methods that reference endpoints
 * not currently defined in the ApiEndpointName enum.
 * 
 * To use this class, you need to:
 * 1. Add the required endpoint names to ApiEndpointName enum in types.ts
 * 2. Add the corresponding endpoint definitions to apiEndpoints.ts
 */
export class RequestsWrapper {
    private apiService: ApiService;
  
    constructor(baseUrl: string, headers: Record<string, string>) {
      this.apiService = new ApiService(baseUrl, headers);
    }
  
    async getUserPermissions(
      token: string,
      expectedStatus: StatusCodes = StatusCodes.OK,
    ): Promise<TokenPermissions> {
      return await this.apiService.call(ApiEndpointName.GetPermissionList, token, {
        expectedStatus,
      });
    }
  
    async fetchUser(
      token: string,
      userId: string,
      expectedStatus: StatusCodes = StatusCodes.OK,
    ): Promise<UserData> {
      return await this.apiService.call(ApiEndpointName.FetchUserData, token, {
        pathParams: { userId },
        expectedStatus,
      });
    }
  
    async fetchCompany(
      token: string,
      companyId: string,
      expectedStatus: StatusCodes = StatusCodes.OK,
    ): Promise<CompanyResData> {
      return await this.apiService.call(ApiEndpointName.FetchCompanyData, token, {
        pathParams: { companyId },
        expectedStatus,
      });
    }
  
    async updateUserStatus(
      token: string,
      userId: string,
      payload: entityStatus,
      expectedStatus: StatusCodes = StatusCodes.OK,
    ): Promise<entityStatus> {
      return await this.apiService.call(ApiEndpointName.UpdateUserStatus, token, {
        pathParams: { userId },
        payload,
        expectedStatus,
      });
    }
  
    async updateCompanyStatus(
      token: string,
      companyId: string,
      payload: entityStatus,
      expectedStatus: StatusCodes = StatusCodes.OK,
    ): Promise<CompaniesResData> {
      return await this.apiService.call(ApiEndpointName.UpdateCompanyStatus, token, {
        pathParams: { companyId },
        payload,
        expectedStatus,
      });
    }
  
    async resendUserInvite(
      token: string,
      userId: string,
      query?: Record<string, number | boolean>,
      expectedStatus: StatusCodes = StatusCodes.NO_CONTENT,
    ): Promise<void & ErrorsResponse> {
      return await this.apiService.call(ApiEndpointName.ResendUserInvite, token, {
        pathParams: { userId },
        expectedStatus,
        queryParams: query,
      });
    }
  
    async fetchAllCompanies(
      token: string,
      query?: Record<string, string | number | boolean>,
      expectedStatus: StatusCodes = StatusCodes.OK,
    ): Promise<CompaniesResData & ErrorsResponse> {
      return await this.apiService.call(ApiEndpointName.FetchAllCompanies, token, {
        expectedStatus,
        queryParams: query,
      });
    }
  
    async fetchCompanySettings(
      token: string,
      companyId: string,
      expectedStatus: StatusCodes = StatusCodes.OK,
    ): Promise<CompanySuites> {
      return await this.apiService.call(ApiEndpointName.FetchCompanyAppSettings, token, {
        pathParams: { companyId },
        expectedStatus,
      });
    }

    async fetchCompanyTheme(
        token: string,
        companyId: string,
        expectedStatus: StatusCodes = StatusCodes.OK,
      ): Promise<ThemeResponse> {
        return await this.apiService.call(ApiEndpointName.FetchCompanyTheme, token, {
          pathParams: { companyId },
          expectedStatus,
        });
      }
    
      async updateUserData(
        token: string,
        payload: CreateUser,
        userId: string,
        expectedStatus = StatusCodes.NO_CONTENT,
      ): Promise<ErrorsResponse & void> {
        return await this.apiService.call(ApiEndpointName.UpdateUserData, token, {
          pathParams: { userId },
          expectedStatus,
          payload,
        });
      }
    
      async updateCompanyData(
        token: string,
        payload: CompanyUpdateData,
        companyId: string,
        expectedStatus = StatusCodes.NO_CONTENT,
      ): Promise<void & ErrorsResponse> {
        return await this.apiService.call(ApiEndpointName.UpdateCompany, token, {
          pathParams: { companyId },
          expectedStatus,
          payload,
        });
      }
    
      async updateCompanySettings(
        token: string,
        payload: CompanyAppSettingsPayload,
        companyId: string,
        expectedStatus = StatusCodes.NO_CONTENT,
      ): Promise<void & ErrorsResponse> {
        return await this.apiService.call(ApiEndpointName.UpdateCompanyAppSettings, token, {
          pathParams: { companyId },
          expectedStatus,
          payload,
        });
      }
    
      async postCreateUser(
        token: string,
        payload: CreateUser,
        expectedStatus: StatusCodes = StatusCodes.CREATED,
      ): Promise<string & ErrorsResponse> {
        return await this.apiService.call(ApiEndpointName.AddUserToCompony, token, {
          expectedStatus,
          payload,
        });
      }
    
      async postCreateCompany(
        token: string,
        payload: CompanyReqData,
        expectedStatus: StatusCodes = StatusCodes.CREATED,
      ): Promise<string & ErrorsResponse> {
        return await this.apiService.call(ApiEndpointName.CreateCompany, token, {
          expectedStatus,
          payload,
        });
      }
    
      async getCompaniesRoles(
        token: string,
        companyId: number,
        expectedStatus: StatusCodes = StatusCodes.OK,
      ): Promise<RolesResponse> {
        return await this.apiService.call(ApiEndpointName.FetchCompanyAppRoles, token, {
          pathParams: { companyId: companyId.toString() },
          expectedStatus,
        });
      }
    }