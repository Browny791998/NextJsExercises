// src/components/test_component/RadioGroup.tsx
import React from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { cn } from '@/lib/utils'

interface RadioOption {
  value: string
  label: string
}

interface RadioGroupFieldProps {
  name: string
  label: string
  options: RadioOption[]
  required?: boolean
  className?: string
}

export function RadioGroupField({ name, label, options, required = false, className }: RadioGroupFieldProps) {
  return (
    <FormField
      name={name}
      render={({ field }) => (
        <FormItem className={cn('space-y-3', className)}>
          <FormLabel>
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </FormLabel>
          <FormControl>
            <RadioGroupPrimitive.Root
              value={field.value}
              onValueChange={field.onChange}
              className="flex flex-col space-y-2"
            >
              {options.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <RadioGroupPrimitive.Item
                    value={option.value}
                    id={`${name}-${option.value}`}
                    className="h-4 w-4 rounded-full border border-gray-300 focus:ring-2 focus:ring-blue-500"
                  >
                    <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-blue-600" />
                    </RadioGroupPrimitive.Indicator>
                  </RadioGroupPrimitive.Item>
                  <label
                    htmlFor={`${name}-${option.value}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {option.label}
                  </label>
                </div>
              ))}
            </RadioGroupPrimitive.Root>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}