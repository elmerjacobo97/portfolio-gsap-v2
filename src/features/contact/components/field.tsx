import { ChevronDown } from "lucide-react";

import { cn } from "@/shared/lib/cn";

/** Rounded input field with clear surface contrast, focus highlight, and error state. */
export function Field({
	name,
	label,
	placeholder,
	type = "text",
	autoComplete,
	required,
	textarea,
	options,
	error,
	defaultValue,
	className,
}: {
	name: string;
	label: string;
	placeholder?: string;
	type?: string;
	autoComplete?: string;
	required?: boolean;
	textarea?: boolean;
	options?: readonly string[];
	error?: string;
	defaultValue?: string;
	className?: string;
}) {
	const id = `field-${name}`;
	const errorId = `${id}-error`;

	const control = cn(
		"peer text-base text-text placeholder:text-text-muted sm:text-body bg-surface w-full rounded-xl border px-4 py-3 outline-none transition-colors duration-200",
		error
			? "border-alert-500 focus:border-alert-500"
			: "border-rule hover:border-rule-strong focus:border-accent group-data-[highlighted=true]:border-accent",
	);
	const isSelect = Boolean(options);

	return (
		<div className={cn("field group relative", className)}>
			<label
				htmlFor={id}
				className="u-label mb-2 block transition-colors duration-200 group-data-[highlighted=true]:text-accent"
			>
				{label}
				{required ? <span className="text-accent"> *</span> : null}
			</label>

			<div className="relative">
				{textarea ? (
					<textarea
						id={id}
						name={name}
						placeholder={placeholder}
						required={required}
						rows={4}
						defaultValue={defaultValue}
						aria-invalid={error ? true : undefined}
						aria-describedby={error ? errorId : undefined}
						className={cn(control, "field-sizing-content min-h-32 resize-none")}
					/>
				) : options ? (
					<select
						id={id}
						name={name}
						required={required}
						defaultValue={defaultValue || undefined}
						className={cn(control, "appearance-none pr-10")}
					>
						{options.map((option) => (
							<option key={option} value={option} className="bg-surface">
								{option}
							</option>
						))}
					</select>
				) : (
					<input
						id={id}
						name={name}
						type={type}
						placeholder={placeholder}
						autoComplete={autoComplete}
						spellCheck={type === "email" ? false : undefined}
						required={required}
						defaultValue={defaultValue}
						aria-invalid={error ? true : undefined}
						aria-describedby={error ? errorId : undefined}
						className={control}
					/>
				)}

				{isSelect ? (
					<ChevronDown
						aria-hidden
						size={16}
						strokeWidth={1.75}
						className="text-text-dim pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
					/>
				) : null}
			</div>

			{error ? (
				<p id={errorId} className="u-label text-alert-500 mt-2">
					{error}
				</p>
			) : null}
		</div>
	);
}
