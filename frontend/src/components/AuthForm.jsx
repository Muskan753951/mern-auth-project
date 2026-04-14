import { Link } from "react-router-dom";

function AuthForm({
  title,
  subtitle,
  fields,
  formData,
  onChange,
  onSubmit,
  loading,
  error,
  success,
  buttonText,
  footerText,
  footerLink,
  footerLabel
}) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-8">
      <div className="mb-8 text-center">
        <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">
          Welcome
        </span>
        <h1 className="mt-4 font-display text-[2.2rem] text-amber-900">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-stone-500">{subtitle}</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="mb-2 block text-sm font-medium text-stone-700">
              {field.label}
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              value={formData[field.name]}
              onChange={onChange}
              placeholder={field.placeholder}
              className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-amber-500"
            />
          </div>
        ))}

        {error ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
        {success ? (
          <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-stone-900 px-4 py-3 font-semibold text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Please wait..." : buttonText}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-stone-500">
        {footerText}{" "}
        <Link to={footerLink} className="font-semibold text-amber-700 hover:text-amber-800">
          {footerLabel}
        </Link>
      </p>
    </div>
  );
}

export default AuthForm;
