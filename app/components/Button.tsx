import React from 'react';
import Link from 'next/link';
import styles from './Button.module.scss';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'base' | 'large';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  icon?: React.ReactNode;
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'base',
  href,
  onClick,
  type = 'button',
  disabled = false,
  icon
}: ButtonProps) {
  const className = `${styles.button} ${styles[`button--${variant}`]} ${size === 'large' ? styles['button--large'] : ''}`;
  
  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
        {icon && <span className={styles.button__icon}>{icon}</span>}
      </Link>
    );
  }
  
  return (
    <button 
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
      {icon && <span className={styles.button__icon}>{icon}</span>}
    </button>
  );
}
