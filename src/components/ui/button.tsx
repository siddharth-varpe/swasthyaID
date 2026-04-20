import * as React from "react"
import { cn } from "@/utils/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "accent"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    
    const baseClass = "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 font-body"
    
    const variants: Record<string, string> = {
      default: "bg-primary text-white hover:bg-primary-light shadow-sm",
      accent: "bg-accent text-slate-900 hover:bg-accent-soft shadow-sm font-bold",
      destructive: "bg-danger text-white hover:bg-danger/90 shadow-sm",
      outline: "border border-border bg-background hover:bg-slate-100 text-textPrimary",
      secondary: "bg-slate-100 text-textPrimary hover:bg-slate-200",
      ghost: "hover:bg-slate-100 text-textPrimary",
      link: "text-primary underline-offset-4 hover:underline",
    }
    
    const sizes: Record<string, string> = {
      default: "h-10 px-4 py-2",
      sm: "h-9 rounded-lg px-3",
      lg: "h-12 rounded-xl px-8",
      icon: "h-10 w-10",
    }
    
    return (
      <button
        className={cn(baseClass, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
