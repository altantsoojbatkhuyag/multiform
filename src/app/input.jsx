export function Input({
  type,
  value,
  name,
  label,
  onChange,
  placeholder,
  error,
  formData,
  onFocus,
  isClicked,
}) {
  console.log("error", error);

  return (
    <div>
      <p className="mt-2 mb-1.5 font-inter font-semibold text-[14px] leading-4tracking-[-0.01em] align-bottom">
        {label}
        <span className="text-[#E14942]">*</span>
      </p>
      <input
        className={`w-full p-3 text-base leading-5 rounded-md outline-[#8E8E8E] border border-[#8E8E8E] focus:outline-[#0CA5E9] text-[#121316] ${isClicked && error ? "border-red-600" : "focus:outline-[#0CA5E9]"}`}
        type={type}
        value={value}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={onFocus}
      />
    </div>
  );
}
