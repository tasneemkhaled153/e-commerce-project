import React from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface FormField {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
}

interface AuthFormProps {
  title: string;
  fields: FormField[];
  submitText: string;
  isLoading?: boolean;
  onSubmit: (data: Record<string, string>) => void;
  footer?: React.ReactNode;
}

export const AuthForm: React.FC<AuthFormProps> = ({
  title,
  fields,
  submitText,
  isLoading = false,
  onSubmit,
  footer,
}) => {
  const [formData, setFormData] = React.useState<Record<string, string>>({});
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    fields.forEach((field) => {
      if (field.required && !formData[field.name]) {
        newErrors[field.name] = `${field.label} is required`;
        isValid = false;
      }

      // Email validation
      if (field.type === 'email' && formData[field.name]) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData[field.name])) {
          newErrors[field.name] = 'Please enter a valid email address';
          isValid = false;
        }
      }

      // Password validation
      if (field.name === 'password' && formData[field.name]) {
        if (formData[field.name].length < 6) {
          newErrors[field.name] = 'Password must be at least 6 characters';
          isValid = false;
        }
      }

      // Password confirmation validation
      if (field.name === 'confirmPassword' && formData[field.name]) {
        if (formData[field.name] !== formData['password']) {
          newErrors[field.name] = 'Passwords do not match';
          isValid = false;
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6">{title}</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((field) => (
          <Input
            key={field.name}
            name={field.name}
            type={field.type}
            label={field.label}
            placeholder={field.placeholder}
            value={formData[field.name] || ''}
            onChange={handleChange}
            error={errors[field.name]}
            required={field.required}
          />
        ))}
        
        <Button
          type="submit"
          className="w-full"
          isLoading={isLoading}
        >
          {submitText}
        </Button>
      </form>
      
      {footer && (
        <div className="mt-4 text-center text-sm">
          {footer}
        </div>
      )}
    </div>
  );
};