type SelectFieldProps = {
  label: string;
  name: string;
  placeholder: string;
  options: { value: string; label: string}[];
};

const SelectForm = ({
  label,
  name,
  placeholder,
  options,
}: SelectFieldProps) => {
  return (
    <div className="px-3">
      <label className="block text-sm text-neutral-500 mb-2">{label}</label>

      <select
        name={name}
        id={name}
        className="w-full font-medium text-neutral-900 outline-none cursor-pointer"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectForm;
