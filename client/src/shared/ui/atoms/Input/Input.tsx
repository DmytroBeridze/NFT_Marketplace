import type { InputProps } from './types';

export const Input = ({
  dataTestid,
  id,
  type = 'text',
  field,
  meta,
  placeholder,
  className,
  leftIcon,
  rightIcon,
  onRightIconClick,
  disabled,
  accept, // вказується для завантаження файлів
  label,
  labelClass,
  autoComplete,
  wrapperClass, //для розтягування інпута на всю довжину  wrapperClass="w-full flex "
}: InputProps) => {
  return (
    <div className={wrapperClass}>
      {label && (
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
      )}

      <div className="w-full min-w-0">
        <div className="relative flex w-full">
          {leftIcon && (
            <span className="absolute top-1/2 -translate-y-1/2 left-[16px]">
              {leftIcon}
            </span>
          )}

          <input
            {...field}
            id={id}
            type={type}
            placeholder={placeholder}
            className={`w-full min-w-0 font-sans ${className} ${
              meta.error && meta.touched ? '!border-red-500 !border' : ''
            }`}
            accept={accept}
            autoComplete={autoComplete}
            disabled={disabled}
            data-testid={dataTestid}
          />

          {rightIcon && (
            <span
              onClick={onRightIconClick}
              className="absolute top-1/2 -translate-y-1/2 right-[16px] cursor-pointer"
            >
              {rightIcon}
            </span>
          )}
        </div>
        {/* <div className="relative flex w-full">
          <input
            {...field}
            id={id}
            type={type}
            placeholder={placeholder}
            className={`w-full min-w-0 font-sans ${className} ${
              meta.error && meta.touched ? '!border-red-500 !border' : ''
            }`}
            accept={accept}
            autoComplete={autoComplete}
            disabled={disabled}
            data-testid={dataTestid}
          />
        </div> */}

        <div className="h-5">
          {meta.error && meta.touched && (
            <div data-testid="error-message" className="text-red-500">
              {meta.error}
            </div>
          )}
        </div>
      </div>
    </div>

    // <div className={wrapperClass}>
    //   {label && (
    //     <label htmlFor={id} className={labelClass}>
    //       {label}
    //     </label>
    //   )}

    //   <div // для розтягування інпута на всю ширину
    //     className="basis-0 grow shrink  "
    //   >
    //     {/* для вирівнювання іконок відносно інпута */}
    //     <div className="relative flex ">
    //       {leftIcon && (
    //         <span className="absolute top-1/2 -translate-y-1/2 left-[16px]">
    //           {leftIcon}
    //         </span>
    //       )}
    //       <input
    //         {...field}
    //         // style={{ fontSize: '16px', fontFamily: 'system-ui' }}
    //         id={id}
    //         type={type}
    //         placeholder={placeholder}
    //         className={`placeholder:text-base font-sans  ${className}  ${meta.error && meta.touched ? '!border-red-500 !border' : ''} `}
    //         accept={accept}
    //         autoComplete={autoComplete}
    //         disabled={disabled}
    //         data-testid={dataTestid}
    //       />
    //       {rightIcon && (
    //         <span
    //           onClick={onRightIconClick}
    //           className="absolute top-1/2 -translate-y-1/2 right-[16px]"
    //         >
    //           {rightIcon}
    //         </span>
    //       )}
    //     </div>
    //     <div className="h-5 ">
    //       {meta.error && meta.touched && (
    //         <div className="text-red-500">{meta.error}</div>
    //       )}
    //     </div>
    //   </div>
    // </div>
  );
};
