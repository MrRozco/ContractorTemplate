'use client';

import { Component, ErrorInfo, ReactNode } from 'react';

interface ComponentRendererProps {
  children: ReactNode;
  componentName: string;
  data?: any;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface ComponentRendererState {
  hasError: boolean;
  error?: Error;
}

/**
 * ComponentRenderer - Error boundary and logger for components
 * 
 * Features:
 * - Catches rendering errors and displays fallback UI
 * - Logs data validation issues in development
 * - Tracks component rendering for debugging
 * - Provides helpful error messages
 * 
 * Usage:
 * ```tsx
 * <ComponentRenderer
 *   componentName="Hero"
 *   data={heroData}
 *   fallback={<HeroSkeleton />}
 * >
 *   <Hero data={heroData} />
 * </ComponentRenderer>
 * ```
 */
class ComponentRenderer extends Component<ComponentRendererProps, ComponentRendererState> {
  constructor(props: ComponentRendererProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ComponentRendererState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    const { componentName, data, onError } = this.props;
    
    // Log error details
    console.error(`❌ Error in component: ${componentName}`);
    console.error('Error:', error);
    console.error('Error Info:', errorInfo);
    
    if (data !== undefined) {
      console.warn(`📊 Component data at time of error:`, data);
    } else {
      console.warn(`⚠️ No data provided to ${componentName}, using fallback/defaults`);
    }

    // Call custom error handler if provided
    if (onError) {
      onError(error, errorInfo);
    }
  }

  componentDidMount() {
    this.validateData();
  }

  componentDidUpdate(prevProps: ComponentRendererProps) {
    if (prevProps.data !== this.props.data) {
      this.validateData();
    }
  }

  validateData() {
    const { componentName, data } = this.props;
    const isDevelopment = process.env.NODE_ENV === 'development';
    
    if (!isDevelopment) return;

    // Log component render
    if (process.env.DEBUG_COMPONENTS === 'true') {
      console.log(`🔄 Rendering: ${componentName}`, data ? '(with data)' : '(using defaults)');
    }

    // Validate data presence
    if (data === undefined) {
      console.warn(
        `⚠️ [${componentName}] No data provided. Using default/hardcoded data.\n` +
        `   To provide data, pass the 'data' prop to the component.`
      );
      return;
    }

    if (data === null) {
      console.error(
        `❌ [${componentName}] Data is null. This may cause rendering issues.\n` +
        `   Check your data source and ensure it returns valid data.`
      );
      return;
    }

    // Validate data structure
    if (typeof data !== 'object') {
      console.error(
        `❌ [${componentName}] Data must be an object, received ${typeof data}.\n` +
        `   Current value:`, data
      );
      return;
    }

    // Check for empty objects
    if (Object.keys(data).length === 0) {
      console.warn(
        `⚠️ [${componentName}] Data object is empty.\n` +
        `   Component may not display correctly with no data.`
      );
    }

    // Log successful data load in debug mode
    if (process.env.DEBUG_COMPONENTS === 'true') {
      console.log(`✅ [${componentName}] Data validated successfully`, {
        keys: Object.keys(data),
        dataSize: JSON.stringify(data).length
      });
    }
  }

  render() {
    const { hasError, error } = this.state;
    const { children, componentName, fallback } = this.props;

    if (hasError) {
      console.error(
        `🚨 [${componentName}] Component crashed and is using fallback UI.\n` +
        `   Error: ${error?.message}`
      );

      // Return fallback or default error UI
      if (fallback) {
        return fallback;
      }

      // Default error UI (only shown in development)
      if (process.env.NODE_ENV === 'development') {
        return (
          <div style={{
            padding: '2rem',
            margin: '1rem 0',
            border: '2px solid #ef4444',
            borderRadius: '0.5rem',
            backgroundColor: '#fef2f2'
          }}>
            <h3 style={{ color: '#dc2626', margin: '0 0 0.5rem 0' }}>
              ⚠️ Component Error: {componentName}
            </h3>
            <p style={{ color: '#991b1b', margin: '0 0 0.5rem 0' }}>
              {error?.message || 'Unknown error occurred'}
            </p>
            <details style={{ color: '#7f1d1d', fontSize: '0.875rem' }}>
              <summary style={{ cursor: 'pointer', marginBottom: '0.5rem' }}>
                Error Details
              </summary>
              <pre style={{
                padding: '1rem',
                backgroundColor: '#fff',
                border: '1px solid #fecaca',
                borderRadius: '0.25rem',
                overflow: 'auto'
              }}>
                {error?.stack}
              </pre>
            </details>
          </div>
        );
      }

      // In production, return null to hide broken components
      return null;
    }

    return children;
  }
}

export default ComponentRenderer;

/**
 * Lightweight data validator for use in components
 */
export function validateComponentData<T>(
  componentName: string,
  data: T | undefined,
  requiredFields: (keyof T)[]
): T | null {
  const isDevelopment = process.env.NODE_ENV === 'development';

  if (data === undefined || data === null) {
    if (isDevelopment) {
      console.warn(
        `⚠️ [${componentName}] Data is ${data === undefined ? 'undefined' : 'null'}.\n` +
        `   Required fields: ${requiredFields.join(', ')}`
      );
    }
    return null;
  }

  // Check required fields
  const missingFields = requiredFields.filter(field => {
    const value = (data as any)[field];
    return value === undefined || value === null || value === '';
  });

  if (missingFields.length > 0 && isDevelopment) {
    console.error(
      `❌ [${componentName}] Missing required fields:\n` +
      `   ${missingFields.join(', ')}\n` +
      `   Received data:`, data
    );
  }

  return data;
}

/**
 * Helper to log CMS data fetching
 */
export function logCMSFetch(
  componentName: string,
  endpoint: string,
  success: boolean,
  data?: any,
  error?: any
) {
  const isDevelopment = process.env.NODE_ENV === 'development';
  if (!isDevelopment) return;

  if (success) {
    console.log(
      `✅ [${componentName}] CMS data fetched successfully\n` +
      `   Endpoint: ${endpoint}\n` +
      `   Data keys: ${data ? Object.keys(data).join(', ') : 'none'}`
    );
  } else {
    console.error(
      `❌ [${componentName}] CMS data fetch failed\n` +
      `   Endpoint: ${endpoint}\n` +
      `   Error: ${error?.message || 'Unknown error'}`
    );
  }
}
