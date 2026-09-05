import { useId, useState } from 'react';
import Select from './Select';
import SolarIcon from './SolarIcon';

/** Normalize Persian/Arabic digits to ASCII. */
export function toAsciiDigits(value = '') {
  return String(value)
    .replace(/[۰-۹]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 1728))
    .replace(/[٠-٩]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 1584));
}

export function validatePhone(value) {
  const digits = toAsciiDigits(value).replace(/\D/g, '');
  if (!digits) return '';
  if (!/^09\d{9}$/.test(digits)) return 'شماره تلفن وارد شده صحیح نیست.';
  return '';
}

export function validatePassword(value, { min = 6 } = {}) {
  if (!value) return '';
  if (value.length < min) {
    const faMin = String(min).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
    return `رمز عبور باید حداقل ${faMin} کاراکتر باشد.`;
  }
  return '';
}

export function validatePasswordMatch(value, other) {
  if (!value) return '';
  if (value !== other) return 'تأیید رمز عبور با رمز یکسان نیست.';
  return '';
}

export function validateRequired(value, message = 'این فیلد الزامی است.') {
  if (!String(value || '').trim()) return message;
  return '';
}

/**
 * Derive visual state matching the design system:
 * empty | filling | filled | success | error
 */
export function deriveFieldStatus({
  value,
  focused,
  error,
  success,
  status,
}) {
  if (status) return status;
  if (focused) return 'filling';
  if (error) return 'error';
  if (!String(value ?? '').length) return 'empty';
  if (success) return 'success';
  return 'filled';
}

/**
 * Unified form control — pill input / rounded textarea / select
 * with empty, filling, filled, success, and error states.
 */
export default function Field({
  label,
  value,
  onChange,
  onBlur,
  onFocus,
  error: errorProp = '',
  success: successProp,
  validate,
  status: statusProp,
  as = 'input',
  type = 'text',
  className = '',
  hint,
  children,
  id: idProp,
  onClear,
  ...rest
}) {
  const autoId = useId();
  const id = idProp || autoId;
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [editingSearch, setEditingSearch] = useState(false);
  const isPasswordField = as === 'input' && type === 'password';
  const isSearchField = as === 'input' && type === 'search';
  const inputType = isPasswordField && passwordVisible ? 'text' : isSearchField ? 'text' : type;
  const hasValue = String(value ?? '').length > 0;
  const showSearchChip = isSearchField && hasValue && !editingSearch;

  const clearSearch = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onChange?.({
      target: { value: '' },
      currentTarget: { value: '' },
    });
    onClear?.();
  };

  const searchClearBtn = hasValue ? (
    <button
      type="button"
      className="cm-field__search-clear"
      onClick={clearSearch}
      aria-label="حذف کلیدواژه"
      tabIndex={-1}
    >
      <SolarIcon name="close" size={16} />
    </button>
  ) : null;

  const validationError =
    touched && typeof validate === 'function' ? validate(value) || '' : '';
  const error = errorProp || validationError;
  const success =
    successProp ??
    Boolean(
      touched &&
        !error &&
        String(value ?? '').length &&
        typeof validate === 'function' &&
        !validate(value)
    );

  const status = deriveFieldStatus({
    value,
    focused: showSearchChip ? false : focused,
    error,
    success,
    status: statusProp,
  });

  const controlProps = {
    id,
    className: 'cm-field__control',
    value,
    'aria-invalid': status === 'error' || undefined,
    'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
    ...rest,
    ...(isSearchField
      ? {
          name: rest.name || 'q',
          role: 'searchbox',
          enterKeyHint: 'search',
          spellCheck: false,
          autoCorrect: 'off',
          autoCapitalize: 'none',
        }
      : {}),
    onChange: (e) => {
      if (isSearchField) {
        const next = e.target.value;
        const prev = String(value ?? '');
        const inputTypeName = e.nativeEvent?.inputType || '';
        const jumped = Math.abs(String(next).length - prev.length) > 1;
        if (!String(next) || inputTypeName === 'insertReplacementText' || jumped) {
          setEditingSearch(false);
        }
      }
      onChange?.(e);
    },
    onKeyDown: (e) => {
      if (
        isSearchField &&
        (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Delete')
      ) {
        setEditingSearch(true);
      }
      rest.onKeyDown?.(e);
    },
    onFocus: (e) => {
      setFocused(true);
      onFocus?.(e);
    },
    onBlur: (e) => {
      setFocused(false);
      setEditingSearch(false);
      setTouched(true);
      onBlur?.(e);
    },
  };

  let control;
  if (as === 'select') {
    const { className: _ignored, ...selectProps } = controlProps;
    control = (
      <Select {...selectProps} placeholder={rest.placeholder || 'انتخاب کنید'}>
        {children}
      </Select>
    );
  } else if (as === 'textarea') {
    control = <textarea {...controlProps} />;
  } else if (isPasswordField) {
    control = (
      <div className="cm-field__control-wrap">
        <input type={inputType} {...controlProps} />
        <button
          type="button"
          className="cm-field__password-toggle"
          onClick={() => setPasswordVisible((v) => !v)}
          aria-label={passwordVisible ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'}
          aria-pressed={passwordVisible}
          tabIndex={-1}
        >
          {passwordVisible ? (
            <svg className="cm-field__password-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M3 3l18 18M10.58 10.58A2 2 0 0 0 12 15a2 2 0 0 0 1.42-.58M9.88 5.09A10.94 10.94 0 0 1 12 5c5 0 9.27 3.11 11 7.5a11.62 11.62 0 0 1-1.67 2.67M6.1 6.1A11.73 11.73 0 0 0 1 12.5C2.73 16.89 7 20 12 20a10.8 10.8 0 0 0 4.12-.8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg className="cm-field__password-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M1 12.5C2.73 8.11 7 5 12 5s9.27 3.11 11 7.5c-.55 1.3-1.35 2.48-2.33 3.47M12 9a3.5 3.5 0 0 1 3.5 3.5c0 .55-.13 1.07-.35 1.53M5.5 5.5C7.55 4.07 9.68 3.25 12 3.25c5 0 9.27 3.11 11 7.5a11.4 11.4 0 0 1-2.1 3.2M8.5 8.5c-.9.9-1.5 2.13-1.5 3.5 0 2.76 2.24 5 5 5 1.37 0 2.6-.6 3.5-1.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <circle cx="12" cy="12.5" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          )}
        </button>
      </div>
    );
  } else if (isSearchField) {
    control = (
      <div className="cm-field__control-wrap">
        <input type={inputType} {...controlProps} />
        {showSearchChip ? (
          <span className="cm-field__search-chip">
            <span className="cm-field__search-chip-text" aria-hidden="true">
              {value}
            </span>
            {searchClearBtn}
          </span>
        ) : null}
      </div>
    );
  } else {
    control = <input type={type} {...controlProps} />;
  }

  const wrapClass = [
    'cm-field',
    `cm-field--${status}`,
    `cm-field--${as}`,
    isPasswordField ? 'cm-field--password' : '',
    isSearchField ? 'cm-field--search' : '',
    showSearchChip ? 'cm-field--chip' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const body = (
    <>
      {label ? <span className="cm-field__label">{label}</span> : null}
      {control}
      {error ? (
        <span className="cm-field__error" id={`${id}-error`} role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="cm-field__hint" id={`${id}-hint`}>
          {hint}
        </span>
      ) : null}
    </>
  );

  // Avoid <label> around custom Select — option clicks would re-toggle the trigger.
  if (as === 'select') {
    return <div className={wrapClass}>{body}</div>;
  }

  return (
    <label className={wrapClass} htmlFor={id}>
      {body}
    </label>
  );
}
