export interface IValidationFieldsError {
  field: string;
  message: string;
}

export interface IErrorResponse {
  success: boolean;
  message: string;
  errors?: IValidationFieldsError[];
}
