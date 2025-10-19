
export interface LoanFormData {
  Gender: string;
  Married: string;
  Dependents: string;
  Education: string;
  Self_Employed:string;
  ApplicantIncome: number;
  CoapplicantIncome: number;
  LoanAmount: number;
  Loan_Amount_Term: number;
  Credit_History: number;
  Property_Area: string;
}

export type FormKeys = keyof LoanFormData;

export interface PredictionResponse {
  prediction: string;
}

export type PredictionResult = 'Approved' | 'Not Approved' | null;
