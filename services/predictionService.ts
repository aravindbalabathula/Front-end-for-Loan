
import { API_URL } from '../constants';
import type { LoanFormData, PredictionResponse } from '../types';

export const predictLoanStatus = async (formData: LoanFormData): Promise<PredictionResponse> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`API Error: ${response.status} ${response.statusText}. Details: ${errorBody}`);
  }

  return response.json() as Promise<PredictionResponse>;
};
