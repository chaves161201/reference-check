import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  image?: string;
  imageAlt?: string;
  imagePlaceholder?: ReactNode;
}

function Card({ children, className = "", onClick, image, imageAlt, imagePlaceholder }: CardProps) {
  const interactive = !!onClick;
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-200 ${interactive ? "cursor-pointer hover:shadow-md hover:-translate-y-0.5 active:translate-y-0" : ""} ${className}`}
    >
      {(image || imagePlaceholder) && (
        <div className="relative w-full aspect-[16/10] bg-gray-100 overflow-hidden">
          {image ? (
            <img src={image} alt={imageAlt || ""} className="w-full h-full object-cover" />
          ) : (
            imagePlaceholder
          )}
        </div>
      )}
      {children}
    </div>
  );
}

function CardBody({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}

export { Card, CardBody };
