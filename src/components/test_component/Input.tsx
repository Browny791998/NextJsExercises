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

interface InputProps {
  name: string
  label: string
  type?: string
  placeholder?: string
  required?: boolean
  min?: string | number
  max?: string | number
  step?: string
  list?: string
  description?: string
}

export const InputField: React.FC<InputProps> = ({
  name,
  label,
  type = 'text',
  placeholder,
  required = false,
  min,
  max,
  step,
  list,
  description
}) => {
  return (
    <FormField
      name={name}
      render={({ field }) => (
        <FormItem className=''>
          <FormLabel>
            {label} {required && <span className="text-red-500">*</span>}
          </FormLabel>
          <FormControl>
            <Input
              type={type}
              placeholder={placeholder}
              min={min}
              max={max}
              step={step}
              list={list}
              value={field.value as string | number | readonly string[]}
              onChange={(e) => {
                const value = type === 'number' || type === 'range' 
                  ? Number(e.target.value) 
                  : e.target.value
                field.onChange(value)
              }}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
