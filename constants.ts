
export const API_URL = 'https://loan-prediction-1-i2tb.onrender.com/predict';

export const FORM_OPTIONS = {
  Gender: ['Male', 'Female'],
  Married: ['Yes', 'No'],
  Dependents: ['0', '1', '2', '3+'],
  Education: ['Graduate', 'Not Graduate'],
  Self_Employed: ['Yes', 'No'],
  Credit_History: [
    { label: 'Yes (All debts paid)', value: 1 },
    { label: 'No (Debts outstanding)', value: 0 },
  ],
  Property_Area: ['Urban', 'Semiurban', 'Rural'],
};
