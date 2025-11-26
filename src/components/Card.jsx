export default function Card({ title, children, className = "" }) {
  return (
    <div className={`bg-ferrariGray/80 backdrop-blur-md p-6 rounded-xl shadow-glass border border-ferrariRed/30 hover:border-ferrariRed transition-all duration-300 ${className}`}>
      {title && <h2 className="text-xl font-bold mb-4 text-ferrariRed tracking-wider uppercase">{title}</h2>}
      {children}
    </div>
  );
}
