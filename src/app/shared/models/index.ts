export enum ResultCode {
  SUCCESS = 0,
  FAIL = 1,
}

export interface BaseResponse<T extends object = object> {
  data: T;
  resultCode: ResultCode;
  messages: string[];
}
