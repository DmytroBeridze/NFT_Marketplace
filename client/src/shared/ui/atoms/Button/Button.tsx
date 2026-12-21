import { responsiveRadius } from './types';

interface IButtonProps {
  type?: 'button' | 'submit' | 'reset';
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'outline' | 'secondary' | 'loading';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  radius?: 'sm' | 'md' | 'lg' | 'xl' | 'responsive';
  disabled?: boolean;
  dataTestid?: string;
  aria?: string;
}

const variantClasses = {
  primary:
    'bg-primary-accent-color text-primary-text-color bg-hover-primary-accent-color shadow-secondary duration-300',
  outline:
    'border-2  border-primary-accent-color border-hover-primary-accent-color text-primary-text-color shadow-secondary duration-300',
  secondary:
    'bg-adaptive-button-background-color text-inversive-text-color shadow-secondary duration-300 bg-white-button-hover-background-color',
  loading: 'bg-tab-active-background-color duration-300',
};

const baseClass = 'cursor-pointer';

export const Button = ({
  aria,
  dataTestid,

  type = 'button',
  children,
  variant = 'primary',
  radius = 'responsive',
  onClick,
  className = '',
  disabled = false,
}: IButtonProps) => {
  return (
    <button
      aria-label={aria}
      data-testid={dataTestid}
      type={type}
      onClick={onClick}
      className={`${baseClass} ${variantClasses[variant]} ${responsiveRadius[radius]} ${className} `}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
