'use client';

export default function PrintButton() {
  return (
    <button className="pk-btn red" onClick={() => window.print()} type="button">
      Save as PDF / Print
    </button>
  );
}
