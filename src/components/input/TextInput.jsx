const TextInput = ({isDarkMode, value, handleInputChange, textarea, label}) => {
  const InputComponent = textarea ?"textarea":"input";
  return(
    <div className="relative">
    <InputComponent
    type="text"
    className={`w-full px-4 pt-6 pb-2 border rounded-xl transition-all duration-300 outline-none resize-none ${
        isDarkMode
        ? "bg-slate-800/50 border-slate-700 text-white focus:border-yellow-500 focus:bg-slate-800/70"
        : "bg-white/80 border-slate-300 text-slate-900 focus:border-yellow-500 focus:bg-white"
    }`}
    value={value}
    onChange={({target})=> handleInputChange(target.value)}
    />
    
    <label className="text-sm absolute left-4 top-2 pointer-events-none origin-left">
    {label}
    </label>
    </div>
  );
}

export default TextInput