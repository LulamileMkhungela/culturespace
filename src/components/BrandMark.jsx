import React from 'react';

export default function BrandMark({ className = '', style = {}, size }) {
  const s = size ? { width: size, height: size, ...style } : style;
  return (
    <img
      src="/images/culture-space-logo.jpg"
      alt="Culture Space logo"
      className={className}
      style={{ borderRadius: '50%', display: 'block', ...s }}
      loading="eager"
      decoding="async"
    />
  );
}
