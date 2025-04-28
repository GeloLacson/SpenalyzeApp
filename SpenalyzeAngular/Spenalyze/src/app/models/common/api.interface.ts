export interface HttpParamValueInterface {
  [param: string]: any;
}

export interface ApiResponse<T = any> {
  StatusCode: number;
  Success: boolean;
  Message: string;
  Data: T;
  Errors: string[] | null;
  Timestamp: string;
}
