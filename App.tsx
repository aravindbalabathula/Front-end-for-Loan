
import React, { useState, useCallback } from 'react';
import { FORM_OPTIONS } from './constants';
import { predictLoanStatus } from './services/predictionService';
import type { LoanFormData, PredictionResult } from './types';
import FormField from './components/FormField';
import CheckIcon from './components/icons/CheckIcon';
import XIcon from './components/icons/XIcon';

const initialFormData: LoanFormData = {
  Gender: '',
  Married: '',
  Dependents: '',
  Education: '',
  Self_Employed: '',
  ApplicantIncome: 5000,
  CoapplicantIncome: 0,
  LoanAmount: 150,
  Loan_Amount_Term: 360,
  Credit_History: 1,
  Property_Area: '',
};

const ResultDisplay: React.FC<{ result: PredictionResult }> = ({ result }) => {
  if (!result) return null;

  const isApproved = result === 'Approved';
  const bgColor = isApproved ? 'bg-emerald-900/50' : 'bg-rose-900/50';
  const borderColor = isApproved ? 'border-emerald-500' : 'border-rose-500';
  const textColor = isApproved ? 'text-emerald-300' : 'text-rose-300';
  const Icon = isApproved ? CheckIcon : XIcon;

  return (
    <div
      className={`mt-8 p-6 rounded-xl border-2 ${borderColor} ${bgColor} ${textColor} flex items-center gap-4 transition-all duration-300 animate-fade-in`}
    >
      <Icon className="w-10 h-10 flex-shrink-0" />
      <div>
        <h3 className="text-xl font-bold text-white">Prediction Result</h3>
        <p className="text-lg">{`Loan Status: ${result}`}</p>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [formData, setFormData] = useState<LoanFormData>(initialFormData);
  const [prediction, setPrediction] = useState<PredictionResult>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value,
    }));
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setPrediction(null);

    try {
      // Create a payload with the correct data types for the API.
      const dataToSend = {
        ...formData,
        // FIX: Convert Dependents to a number, handling the '3+' case.
        Dependents: formData.Dependents === '3+' ? 3 : Number(formData.Dependents),
        ApplicantIncome: Number(formData.ApplicantIncome),
        CoapplicantIncome: Number(formData.CoapplicantIncome),
        LoanAmount: Number(formData.LoanAmount),
        Loan_Amount_Term: Number(formData.Loan_Amount_Term),
        Credit_History: Number(formData.Credit_History),
      };
      
      // The `predictLoanStatus` function expects `LoanFormData`, but our `dataToSend` has `Dependents`
      // as a number, which may conflict with the strict type definition. We pass it as `any` 
      // because the function only stringifies it, ensuring the runtime behavior is correct.
      const response = await predictLoanStatus(dataToSend as any);
      if (response.prediction === 'Loan Approved') {
        setPrediction('Approved');
      } else {
        setPrediction('Not Approved');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-gray-900 text-white p-4 sm:p-6 lg:p-8 flex items-center justify-center font-sans">
      <main className="w-full max-w-4xl mx-auto">
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl p-6 sm:p-10">
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Smart Loan Predictor
            </h1>
            <p className="mt-3 text-lg text-slate-400 max-w-2xl mx-auto">
              Fill in your details below to get an AI-powered prediction on your loan application status.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <FormField
                label="Gender"
                name="Gender"
                value={formData.Gender}
                onChange={handleChange}
                options={FORM_OPTIONS.Gender}
              />
              <FormField
                label="Marital Status"
                name="Married"
                value={formData.Married}
                onChange={handleChange}
                options={FORM_OPTIONS.Married}
              />
              <FormField
                label="Dependents"
                name="Dependents"
                value={formData.Dependents}
                onChange={handleChange}
                options={FORM_OPTIONS.Dependents}
              />
              <FormField
                label="Education"
                name="Education"
                value={formData.Education}
                onChange={handleChange}
                options={FORM_OPTIONS.Education}
              />
              <FormField
                label="Self Employed"
                name="Self_Employed"
                value={formData.Self_Employed}
                onChange={handleChange}
                options={FORM_OPTIONS.Self_Employed}
              />
               <FormField
                label="Property Area"
                name="Property_Area"
                value={formData.Property_Area}
                onChange={handleChange}
                options={FORM_OPTIONS.Property_Area}
              />
              <FormField
                label="Applicant Income ($)"
                name="ApplicantIncome"
                type="number"
                value={formData.ApplicantIncome}
                onChange={handleChange}
                placeholder="e.g., 5000"
              />
              <FormField
                label="Co-applicant Income ($)"
                name="CoapplicantIncome"
                type="number"
                value={formData.CoapplicantIncome}
                onChange={handleChange}
                placeholder="e.g., 2500"
              />
              <FormField
                label="Loan Amount (in thousands $)"
                name="LoanAmount"
                type="number"
                value={formData.LoanAmount}
                onChange={handleChange}
                placeholder="e.g., 150"
              />
              <FormField
                label="Loan Amount Term (months)"
                name="Loan_Amount_Term"
                type="number"
                value={formData.Loan_Amount_Term}
                onChange={handleChange}
                placeholder="e.g., 360"
              />
               <div className="md:col-span-2">
                 <FormField
                  label="Credit History"
                  name="Credit_History"
                  value={formData.Credit_History}
                  onChange={handleChange}
                  options={FORM_OPTIONS.Credit_History}
                />
               </div>
            </div>

            <div className="mt-10 text-center">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full max-w-xs inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-indigo-600 border border-transparent rounded-lg shadow-lg hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-all duration-200 transform hover:scale-105"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Predicting...
                  </>
                ) : (
                  'Predict Loan Status'
                )}
              </button>
            </div>
          </form>
          
          {error && (
             <div className="mt-8 p-4 text-center text-rose-300 bg-rose-900/50 border-2 border-rose-500 rounded-lg">
                <p><strong>Error:</strong> {error}</p>
             </div>
          )}

          <ResultDisplay result={prediction} />
        </div>
      </main>
    </div>
  );
};

export default App;
