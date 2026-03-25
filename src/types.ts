export type Category = 'Diagnosis' | 'Prognosis' | 'Treatment' | 'Risk Score' | 'Formula';
export type Specialty = 'Cardiology' | 'Nephrology' | 'Gastroenterology' | 'Neurology' | 'Emergency' | 'Critical Care' | 'Infectious Disease' | 'Pediatrics' | 'General';

export interface CalculatorInput {
  id: string;
  label: string;
  type: 'boolean' | 'select' | 'number';
  options?: { label: string; value: number | string }[];
  unit?: string;
  defaultValue?: any;
  tooltip?: string;
}

export interface Calculator {
  id: string;
  name: string;
  nameEn: string;
  category: Category;
  specialty: Specialty;
  description: string;
  whenToUse: string;
  clinicalNotes: string;
  nextSteps: string;
  references: string[];
  tags?: string[];
  inputs: CalculatorInput[];
  author?: string;
  authorTitle?: string;
  calculate: (values: Record<string, any>) => {
    score: number | string;
    unit?: string;
    interpretation: string;
    severity?: 'low' | 'medium' | 'high' | 'critical' | 'normal';
  };
}
