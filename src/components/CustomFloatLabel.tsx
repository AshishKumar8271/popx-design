interface CustomFloatLabelProps {
    label: string,
    id: string,
    name: string,
    type: string,
    placeholder: string,
    required?: boolean,
    showAsterisk?: boolean,
}

const CustomFloatLabel = ({ label, id, name, type, placeholder, required, showAsterisk }: CustomFloatLabelProps) => {
    return (
        <>
            <div className='relative'>
                <label htmlFor={id} className="absolute min-w-16 left-3 -top-3 bg-slate-50 text-sm font-medium text-violet-600 pl-1 pr-4 ">
                    {label}{showAsterisk && <span className="text-red-500 ml-1">*</span>}
                </label>
                <input
                    type={type}
                    id={id}
                    name={name}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent pl-4 text-sm placeholder:font-medium"
                    placeholder={placeholder}
                    required={required}
                />
            </div>
        </>
    )
}

export default CustomFloatLabel