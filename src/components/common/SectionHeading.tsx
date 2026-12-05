import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  scriptLabel?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  icon?: React.ReactNode;
}

/**
 * Editorial boutique section heading aligned with PRESENTIQUE's luxury gifting aesthetic.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  accentWord,
  scriptLabel,
  subtitle,
  align = 'left',
  theme = 'light',
  as = 'h2',
  icon,
}) => {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';
  const Tag = as;

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const idx = title.indexOf(accentWord);
    const before = title.slice(0, idx);
    const after = title.slice(idx + accentWord.length);
    return (
      <>
        {before}
        <span
          className={`italic font-semibold relative inline-block ${
            isDark ? 'text-[#F0CFC0]' : 'text-[#5B1424]'
          }`}
        >
          {accentWord}
          <span
            aria-hidden="true"
            className="block h-[2px] w-full rounded-full bg-gradient-to-r from-[#D49B7E] via-[#F0CCB8] to-transparent mt-0.5"
          />
        </span>
        {after}
      </>
    );
  };

  return (
    <div className={isCenter ? 'text-center mx-auto max-w-2xl' : 'text-left'}>
      {scriptLabel && (
        <p
          className={`font-script text-2xl sm:text-3xl leading-none mb-1 ${
            isDark ? 'text-[#F0CFC0]' : 'text-[#5B1424]'
          }`}
        >
          {scriptLabel}
        </p>
      )}

      <div
        className={`inline-flex items-center gap-2 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="w-5 h-px bg-[#D49B7E] transition-all duration-500" aria-hidden="true" />
        {icon && <span className="animate-sparkle inline-flex">{icon}</span>}
        <span
          className={`text-[11px] uppercase tracking-[0.22em] font-semibold ${
            isDark ? 'text-[#F0CFC0]' : 'text-[#5B1424]'
          }`}
        >
          {eyebrow}
        </span>
        {isCenter && <span className="w-5 h-px bg-[#D49B7E]" aria-hidden="true" />}
      </div>

      <Tag
        className={`font-display ${
          as === 'h1'
            ? 'text-3xl sm:text-4xl lg:text-5xl'
            : as === 'h2'
            ? 'text-2xl sm:text-3xl lg:text-[2.35rem]'
            : 'text-2xl sm:text-3xl'
        } font-bold leading-[1.14] mt-1.5 ${isDark ? 'text-white' : 'text-[#2B1B17]'}`}
      >
        {renderTitle()}
      </Tag>

      {subtitle && (
        <p
          className={`text-xs sm:text-sm leading-relaxed mt-2 ${
            isDark ? 'text-[#FFF8F4]/78' : 'text-[#6B534B]'
          } ${isCenter ? 'mx-auto max-w-xl' : 'max-w-xl'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
