export interface LogInServiceResponse {
   message: string;
   data?:LogInResponse;
}
export interface LogInResponse {
  login: boolean;
   user: IUser;
   token: string;
}