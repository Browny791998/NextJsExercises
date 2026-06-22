import React from 'react'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"

interface TextareaProps {
  name: string
  label: string
  placeholder?: string
  required?: boolean
  rows?: number
  description?: string
}

export const TextareaField: React.FC<TextareaProps> = ({
  name,
  label,
  placeholder,
  required = false,
  rows = 4,
  description
}) => {
  return (
    <FormField
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            {label} {required && <span className="text-red-500">*</span>}
          </FormLabel>
          <FormControl>
            <Textarea
              placeholder={placeholder}
              rows={rows}
              value={field.value as string}
              onChange={field.onChange}
              onBlur={field.onBlur}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
