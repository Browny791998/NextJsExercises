'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { formSchema, FormData } from '@/lib/form-schema'

import { InputField } from '@/components/test_component/Input'
import { CheckboxField } from '@/components/test_component/Checkbox'
import { RadioGroupField } from '@/components/test_component/RadioGroup'
import { TextareaField } from '@/components/test_component/Textarea'
import { SelectField } from '@/components/test_component/Select'
import { MultiCheckboxField } from '@/components/test_component/MultiCheckbox'
import { DatalistField } from '@/components/test_component/Datalist'
import { Form } from '@/components/ui/form'

const TestInputPage: React.FC = () => {
    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            text: 'John Doe',
            password: '',
            email: 'john.doe@example.com',
            number: '42',
            tel: '+1-555-123-4567',
            url: 'https://example.com',
            checkbox: true,
            radio: 'option1',
            date: '2024-01-15',
            time: '14:30',
            file: '',
            color: '#3b82f6',
            range: '50',
            hidden: 'hidden-value',
            textarea: 'This is a sample message for the textarea field.',
            select: 'option2',
            groupedSelect: '',
            autocomplete: 'Apple',
            interests: ['coding'],
            terms: false
        }
    })

    const { handleSubmit, setValue, watch } = form

    const onSubmit = (data: FormData) => {
        console.log('Form submitted:', data)
        alert('Form submitted successfully! Check console for data.')
    }

    // Radio options
    const radioOptions = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
        { value: 'option3', label: 'Option 3' }
    ]

    // Select options
    const selectOptions = [
        { value: 'option1', label: 'First Option' },
        { value: 'option2', label: 'Second Option' },
        { value: 'option3', label: 'Third Option' }
    ]

    // Grouped select options
    const groupedSelectOptions = [
        {
            label: 'Fruits',
            options: [
                { value: 'apple', label: 'Apple' },
                { value: 'banana', label: 'Banana' },
                { value: 'orange', label: 'Orange' }
            ]
        },
        {
            label: 'Vegetables',
            options: [
                { value: 'carrot', label: 'Carrot' },
                { value: 'broccoli', label: 'Broccoli' },
                { value: 'spinach', label: 'Spinach' }
            ]
        }
    ]

    // Multi-checkbox options
    const interestOptions = [
        { value: 'coding', label: 'Coding' },
        { value: 'design', label: 'Design' },
        { value: 'music', label: 'Music' },
        { value: 'sports', label: 'Sports' },
        { value: 'reading', label: 'Reading' }
    ]

    // Autocomplete options
    const autocompleteOptions = [
        { value: 'Apple', label: 'Apple' },
        { value: 'Banana', label: 'Banana' },
        { value: 'Cherry', label: 'Cherry' },
        { value: 'Date', label: 'Date' },
        { value: 'Elderberry', label: 'Elderberry' }
    ]

    return (
        <div className="min-h-screen bg-linear-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold bg-linear-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent sm:text-5xl">
                        Form Showcase
                    </h1>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        A beautiful, responsive form showcasing various input types with modern design
                    </p>
                </div>
                <Form {...form}>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                        <div className="p-6 bg-rose-500 rounded-xl border border-gray-100">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="h-8 w-1.5 bg-indigo-600 rounded-full"></div>
                                <h2 className="text-2xl font-bold text-gray-800">Basic Text Inputs</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField
                                    name="text"
                                    label="Text Input"
                                    placeholder="Enter your name"
                                />
                                <InputField
                                    name="password"
                                    label="Password"
                                    type="password"
                                    placeholder="Enter your password"
                                />
                                <InputField
                                    name="email"
                                    label="Email"
                                    type="email"
                                    placeholder="Enter your email"
                                />
                                <InputField
                                    name="number"
                                    label="Number"
                                    type="number"
                                    placeholder="Enter a number"
                                    min={0}
                                    max={100}
                                />
                                <InputField
                                    name="tel"
                                    label="Phone"
                                    type="tel"
                                    placeholder="+1-555-123-4567"
                                />
                                <InputField
                                    name="url"
                                    label="Website URL"
                                    type="url"
                                    placeholder="https://example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-8 p-6 bg-amber-400 rounded-xl border border-gray-100">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="h-8 w-1.5 bg-indigo-600 rounded-full"></div>
                                <h2 className="text-2xl font-bold text-gray-800">Selection Inputs</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <CheckboxField
                                    name="checkbox"
                                    label="I agree to the terms and conditions"
                                />
                                <RadioGroupField
                                    name="radio"
                                    label="Choose an option"
                                    options={radioOptions}
                                    required
                                />
                                <InputField
                                    name="date"
                                    label="Date"
                                    type="date"
                                    required
                                />
                                <InputField
                                    name="time"
                                    label="Time"
                                    type="time"
                                    required
                                />
                                <InputField
                                    name="file"
                                    label="File Upload"
                                    type="file"
                                />
                                <InputField
                                    name="color"
                                    label="Color Picker"
                                    type="color"
                                />
                            </div>
                        </div>

                        <div className="space-y-8 p-6 bg-white/50 rounded-xl border border-gray-100">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="h-8 w-1.5 bg-purple-600 rounded-full"></div>
                                <h2 className="text-2xl font-bold text-gray-800">Range and Hidden</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField
                                    name="range"
                                    label="Range Slider"
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="1"
                                />
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Hidden Field</label>
                                    <p className="text-sm text-gray-500">Value: {watch('hidden')}</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8 p-6 bg-white/50 rounded-xl border border-gray-100">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="h-8 w-1.5 bg-purple-600 rounded-full"></div>
                                <h2 className="text-2xl font-bold text-gray-800">Text Area</h2>
                            </div>
                            <TextareaField
                                name="textarea"
                                label="Message"
                                placeholder="Enter your message here..."
                                required
                                rows={4}
                            />
                        </div>

                        <div className="space-y-8 p-6 bg-white/50 rounded-xl border border-gray-100">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="h-8 w-1.5 bg-pink-600 rounded-full"></div>
                                <h2 className="text-2xl font-bold text-gray-800">Select Dropdowns</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <SelectField
                                    name="select"
                                    label="Simple Select"
                                    options={selectOptions}
                                    required
                                />
                                <SelectField
                                    name="groupedSelect"
                                    label="Grouped Select (Demo)"
                                    options={groupedSelectOptions}
                                    placeholder="Select a category..."
                                />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800">Autocomplete (Datalist)</h2>
                            <DatalistField
                                name="autocomplete"
                                label="Searchable Dropdown"
                                options={autocompleteOptions}
                                required
                                placeholder="Start typing to see suggestions..."
                            />
                        </div>

                        <div className="space-y-8 p-6 bg-white/50 rounded-xl border border-gray-100">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="h-8 w-1.5 bg-amber-600 rounded-full"></div>
                                <h2 className="text-2xl font-bold text-gray-800">Multi-Select Checkboxes</h2>
                            </div>
                            <MultiCheckboxField
                                name="interests"
                                label="Select your interests"
                                options={interestOptions}
                                setValue={setValue}
                                watch={watch}
                                required
                            />

                            <div className="flex items-center justify-end space-x-4 pt-8">
                                <button
                                    type="button"
                                    className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white/80 hover:bg-white border border-gray-200 rounded-lg shadow-sm transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-8 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                    Submit Form
                                </button>
                            </div>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    )
}

export default TestInputPage
