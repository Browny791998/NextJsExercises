import React from 'react'
import {
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Checkbox } from "@/components/ui/checkbox"
import { UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { FormData } from '@/lib/form-schema'

interface CheckboxOption {
  value: string
  label: string
}

interface MultiCheckboxProps {
  name: keyof FormData
  label: string
  options: CheckboxOption[]
  setValue: UseFormSetValue<FormData>
  watch: UseFormWatch<FormData>
  required?: boolean
  description?: string
}

export const MultiCheckboxField: React.FC<MultiCheckboxProps> = ({
  name,
  label,
  options,
  setValue,
  watch,
  required = false,
  description
}) => {
  const currentValue = watch(name) as string[] || []

  const handleChange = (optionValue: string, checked: boolean) => {
    let newValue: string[]
    
    if (checked) {
      newValue = [...currentValue, optionValue]
    } else {
      newValue = currentValue.filter(item => item !== optionValue)
    }
    
    setValue(name, newValue as FormData[keyof FormData])
  }

  return (
    <FormField
      name={name}
      render={() => (
        <FormItem>
          <FormLabel>
            {label} {required && <span className="text-red-500">*</span>}
          </FormLabel>
          <div className="grid gap-3">
            {options.map((option) => (
              <div key={option.value} className="flex items-center space-x-3">
                <Checkbox
                  id={`${name}-${option.value}`}
                  checked={currentValue.includes(option.value)}
                  onCheckedChange={(checked) => handleChange(option.value, checked as boolean)}
                />
                <FormLabel htmlFor={`${name}-${option.value}`} className="cursor-pointer">
                  {option.label}
                </FormLabel>
              </div>
            ))}
          </div>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
