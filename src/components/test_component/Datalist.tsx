import React from 'react'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

interface DatalistOption {
  value: string
  label: string
}

interface DatalistProps {
  name: string
  label: string
  options: DatalistOption[]
  required?: boolean
  placeholder?: string
  description?: string
}

export const DatalistField: React.FC<DatalistProps> = ({
  name,
  label,
  options,
  required = false,
  placeholder,
  description
}) => {
  const datalistId = `${name}-list`

  return (
    <FormField
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            {label} {required && <span className="text-red-500">*</span>}
          </FormLabel>
          <FormControl>
            <div className="relative">
              <Input
                type="text"
                placeholder={placeholder}
                list={datalistId}
                value={field.value as string}
                onChange={field.onChange}
                onBlur={field.onBlur}
              />
              <datalist id={datalistId} className="absolute -top-full left-0 z-50 bg-white border border-gray-200 rounded-md shadow-lg p-2">
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </datalist>
            </div>
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
