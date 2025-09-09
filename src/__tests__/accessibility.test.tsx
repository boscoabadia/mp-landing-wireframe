import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import HomePage from '../app/[locale]/(site)/page';

// Extend Jest matchers
expect.extend(toHaveNoViolations);

// Mock next-intl
jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} alt={props.alt || ''} />;
  },
}));

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div {...props}>{children}</div>,
    section: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => <section {...props}>{children}</section>,
    h1: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h1 {...props}>{children}</h1>,
    h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h2 {...props}>{children}</h2>,
    h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h3 {...props}>{children}</h3>,
    p: ({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => <p {...props}>{children}</p>,
    button: ({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => <button {...props}>{children}</button>,
    span: ({ children, ...props }: React.HTMLAttributes<HTMLSpanElement>) => <span {...props}>{children}</span>,
    li: ({ children, ...props }: React.LiHTMLAttributes<HTMLLIElement>) => <li {...props}>{children}</li>,
    ul: ({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) => <ul {...props}>{children}</ul>,
    blockquote: ({ children, ...props }: React.HTMLAttributes<HTMLQuoteElement>) => <blockquote {...props}>{children}</blockquote>,
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
}));

describe('Accessibility Tests', () => {
  it('should not have accessibility violations on main page', async () => {
    const { container } = render(<HomePage />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have proper heading hierarchy', () => {
    const { container } = render(<HomePage />);
    const headings = container.querySelectorAll('h1, h2, h3, h4, h5, h6');
    
    // Should have at least one h1
    expect(headings.length).toBeGreaterThan(0);
    
    // Check that h1 comes before h2, h2 before h3, etc.
    let lastLevel = 0;
    headings.forEach((heading) => {
      const level = parseInt(heading.tagName.charAt(1));
      expect(level).toBeGreaterThanOrEqual(lastLevel);
      expect(level - lastLevel).toBeLessThanOrEqual(1);
      lastLevel = level;
    });
  });

  it('should have proper alt text for images', () => {
    const { container } = render(<HomePage />);
    const images = container.querySelectorAll('img');
    
    images.forEach((img) => {
      expect(img).toHaveAttribute('alt');
      expect(img.getAttribute('alt')).not.toBe('');
    });
  });

  it('should have proper button labels', () => {
    const { container } = render(<HomePage />);
    const buttons = container.querySelectorAll('button');
    
    buttons.forEach((button) => {
      // Button should have accessible text (either text content or aria-label)
      const hasText = button.textContent?.trim() !== '';
      const hasAriaLabel = button.hasAttribute('aria-label');
      expect(hasText || hasAriaLabel).toBe(true);
    });
  });

  it('should have proper form labels and associations', () => {
    const { container } = render(<HomePage />);
    const inputs = container.querySelectorAll('input, textarea, select');
    
    inputs.forEach((input) => {
      const id = input.getAttribute('id');
      if (id) {
        const label = container.querySelector(`label[for="${id}"]`);
        expect(label).toBeTruthy();
      }
    });
  });
});
