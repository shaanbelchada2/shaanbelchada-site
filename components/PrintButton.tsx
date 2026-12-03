'use client';

export default function PrintButton() {
  return (
    <button className="pk-btn pk-hide-sm" onClick={() => window.print()} type="button">
      Print
    </button>
  );
}
