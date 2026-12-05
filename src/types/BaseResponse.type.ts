export type BaseResponse<T> = {
  data: T | null;
  success: boolean;
  message: string;
};
