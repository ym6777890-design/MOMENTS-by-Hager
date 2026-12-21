import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "bg-cream border border-dusty-rose rounded-xl overflow-hidden transition-all duration-300",
        hover && "hover:shadow-lg hover:-translate-y-1 hover:border-champagne",
        className,
      )}
      {...props}
    />
  ),
);

Card.displayName = "Card";

export interface CardImageProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  aspect?: "square" | "portrait" | "landscape" | "wide";
}

export const CardImage = React.forwardRef<HTMLDivElement, CardImageProps>(
  ({ className, src, alt, aspect = "square", ...props }, ref) => {
    const aspectClasses = {
      square: "aspect-square",
      portrait: "aspect-[3/4]",
      landscape: "aspect-[4/3]",
      wide: "aspect-[16/9]",
    };

    return (
      <div
        ref={ref}
        className={cn("relative overflow-hidden bg-dusty-rose", aspectClasses[aspect], className)}
        {...props}
      >
        <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover" />
      </div>
    );
  },
);

CardImage.displayName = "CardImage";

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}
export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6", className)} {...props} />
  ),
);
CardContent.displayName = "CardContent";

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}
export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("font-serif text-xl font-bold text-warm-brown mb-2", className)}
      {...props}
    />
  ),
);
CardTitle.displayName = "CardTitle";

export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}
export const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-dusty-rose text-sm leading-relaxed", className)} {...props} />
  ),
);
CardDescription.displayName = "CardDescription";
